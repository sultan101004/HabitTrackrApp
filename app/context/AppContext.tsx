'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import * as api from '@/lib/api'

export interface Goal {
  _id?: string
  id: string
  title: string
  progress: number
  streak: number
  target?: number
  createdAt: string
  updatedAt?: string
}

export interface Habit {
  _id?: string
  id: string
  name: string
  completed: boolean
  streak: number
  completedDates: string[]
  createdAt: string
  updatedAt?: string
}

interface AppContextType {
  goals: Goal[]
  habits: Habit[]
  darkMode: boolean
  loading: boolean
  error: string | null
  toggleDarkMode: () => void
  addGoal: (goal: Omit<Goal, 'id' | '_id' | 'createdAt'>) => Promise<void>
  updateGoal: (id: string, updates: Partial<Goal>) => Promise<void>
  deleteGoal: (id: string) => Promise<void>
  addHabit: (habit: Omit<Habit, 'id' | '_id' | 'completed' | 'streak' | 'completedDates' | 'createdAt'>) => Promise<void>
  updateHabit: (id: string, updates: Partial<Habit>) => Promise<void>
  deleteHabit: (id: string) => Promise<void>
  toggleHabit: (id: string) => Promise<void>
  getStats: () => { completionRate: number; longestStreak: number; habitsDone: number }
  refreshData: () => Promise<void>
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>([])
  const [habits, setHabits] = useState<Habit[]>([])
  const [darkMode, setDarkMode] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Helper to convert MongoDB document to our Goal/Habit format
  const normalizeGoal = (doc: any): Goal => ({
    id: doc._id?.toString() || doc.id,
    _id: doc._id?.toString(),
    title: doc.title,
    progress: doc.progress,
    streak: doc.streak,
    target: doc.target,
    createdAt: doc.createdAt || new Date().toISOString(),
    updatedAt: doc.updatedAt,
  })

  const normalizeHabit = (doc: any): Habit => ({
    id: doc._id?.toString() || doc.id,
    _id: doc._id?.toString(),
    name: doc.name,
    completed: doc.completed,
    streak: doc.streak,
    completedDates: doc.completedDates || [],
    createdAt: doc.createdAt || new Date().toISOString(),
    updatedAt: doc.updatedAt,
  })

  // Load data from API or localStorage fallback
  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Try to load from API first (with fast timeout)
      try {
        const [goalsData, habitsData] = await Promise.all([
          api.fetchGoals(),
          api.fetchHabits(),
        ])
        
        setGoals(goalsData.map(normalizeGoal))
        setHabits(habitsData.map(normalizeHabit))
      } catch (apiError: any) {
        // Fallback to localStorage if API fails or times out
        if (!apiError.message?.includes('timeout')) {
          console.warn('API not available, using localStorage:', apiError)
        }
        const savedGoals = localStorage.getItem('progressiq_goals')
        const savedHabits = localStorage.getItem('progressiq_habits')
        
        if (savedGoals) {
          try {
            const parsed = JSON.parse(savedGoals)
            setGoals(parsed.map((g: any) => ({ ...g, id: g.id?.toString() || String(g.id) })))
          } catch (e) {
            // Invalid JSON, skip
          }
        }
        if (savedHabits) {
          try {
            const parsed = JSON.parse(savedHabits)
            setHabits(parsed.map((h: any) => ({ ...h, id: h.id?.toString() || String(h.id) })))
          } catch (e) {
            // Invalid JSON, skip
          }
        }
      }
    } catch (err: any) {
      setError(err.message)
      console.error('Error loading data:', err)
    } finally {
      setLoading(false)
    }
  }

  // Load theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('progressiq_theme')
    if (savedTheme === 'dark') {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    } else {
      setDarkMode(false)
      document.documentElement.classList.remove('dark')
    }
  }, [])

  // Load data on mount
  useEffect(() => {
    loadData()
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('progressiq_theme', newDarkMode ? 'dark' : 'light')
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const refreshData = async () => {
    await loadData()
  }

  const addGoal = async (goalData: Omit<Goal, 'id' | '_id' | 'createdAt'>) => {
    try {
      const newGoal = await api.createGoal(goalData)
      setGoals([...goals, normalizeGoal(newGoal)])
      // Also save to localStorage as backup
      localStorage.setItem('progressiq_goals', JSON.stringify([...goals, normalizeGoal(newGoal)]))
    } catch (err: any) {
      // Fallback to localStorage
      const newGoal: Goal = {
        ...goalData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      }
      setGoals([...goals, newGoal])
      localStorage.setItem('progressiq_goals', JSON.stringify([...goals, newGoal]))
    }
  }

  const updateGoal = async (id: string, updates: Partial<Goal>) => {
    try {
      const updated = await api.updateGoal(id, updates)
      setGoals(goals.map(goal => goal.id === id ? normalizeGoal(updated) : goal))
      localStorage.setItem('progressiq_goals', JSON.stringify(goals.map(goal => goal.id === id ? normalizeGoal(updated) : goal)))
    } catch (err: any) {
      // Fallback to localStorage
      setGoals(goals.map(goal => goal.id === id ? { ...goal, ...updates } : goal))
      localStorage.setItem('progressiq_goals', JSON.stringify(goals.map(goal => goal.id === id ? { ...goal, ...updates } : goal)))
    }
  }

  const deleteGoal = async (id: string) => {
    try {
      await api.deleteGoal(id)
      setGoals(goals.filter(goal => goal.id !== id))
      localStorage.setItem('progressiq_goals', JSON.stringify(goals.filter(goal => goal.id !== id)))
    } catch (err: any) {
      // Fallback to localStorage
      setGoals(goals.filter(goal => goal.id !== id))
      localStorage.setItem('progressiq_goals', JSON.stringify(goals.filter(goal => goal.id !== id)))
    }
  }

  const addHabit = async (habitData: Omit<Habit, 'id' | '_id' | 'completed' | 'streak' | 'completedDates' | 'createdAt'>) => {
    try {
      const newHabit = await api.createHabit(habitData)
      setHabits([...habits, normalizeHabit(newHabit)])
      localStorage.setItem('progressiq_habits', JSON.stringify([...habits, normalizeHabit(newHabit)]))
    } catch (err: any) {
      // Fallback to localStorage
      const newHabit: Habit = {
        ...habitData,
        id: Date.now().toString(),
        completed: false,
        streak: 0,
        completedDates: [],
        createdAt: new Date().toISOString(),
      }
      setHabits([...habits, newHabit])
      localStorage.setItem('progressiq_habits', JSON.stringify([...habits, newHabit]))
    }
  }

  const updateHabit = async (id: string, updates: Partial<Habit>) => {
    try {
      const updated = await api.updateHabit(id, updates)
      setHabits(habits.map(habit => habit.id === id ? normalizeHabit(updated) : habit))
      localStorage.setItem('progressiq_habits', JSON.stringify(habits.map(habit => habit.id === id ? normalizeHabit(updated) : habit)))
    } catch (err: any) {
      // Fallback to localStorage
      setHabits(habits.map(habit => habit.id === id ? { ...habit, ...updates } : habit))
      localStorage.setItem('progressiq_habits', JSON.stringify(habits.map(habit => habit.id === id ? { ...habit, ...updates } : habit)))
    }
  }

  const deleteHabit = async (id: string) => {
    try {
      await api.deleteHabit(id)
      setHabits(habits.filter(habit => habit.id !== id))
      localStorage.setItem('progressiq_habits', JSON.stringify(habits.filter(habit => habit.id !== id)))
    } catch (err: any) {
      // Fallback to localStorage
      setHabits(habits.filter(habit => habit.id !== id))
      localStorage.setItem('progressiq_habits', JSON.stringify(habits.filter(habit => habit.id !== id)))
    }
  }

  const toggleHabit = async (id: string) => {
    try {
      const updated = await api.toggleHabit(id)
      setHabits(habits.map(habit => habit.id === id ? normalizeHabit(updated) : habit))
      localStorage.setItem('progressiq_habits', JSON.stringify(habits.map(habit => habit.id === id ? normalizeHabit(updated) : habit)))
    } catch (err: any) {
      // Fallback to localStorage
      const today = new Date().toISOString().split('T')[0]
      setHabits(habits.map(habit => {
        if (habit.id === id) {
          const hasCompletedToday = habit.completedDates.includes(today)
          
          if (!hasCompletedToday) {
            const newCompletedDates = [...habit.completedDates, today]
            const sortedDates = [...newCompletedDates].sort().reverse()
            let streak = 1
            for (let i = 0; i < sortedDates.length - 1; i++) {
              const date1 = new Date(sortedDates[i])
              const date2 = new Date(sortedDates[i + 1])
              const diffDays = Math.floor((date1.getTime() - date2.getTime()) / (1000 * 60 * 60 * 24))
              if (diffDays === 1) {
                streak++
              } else {
                break
              }
            }
            return {
              ...habit,
              completed: true,
              completedDates: newCompletedDates,
              streak,
            }
          } else {
            const newCompletedDates = habit.completedDates.filter(d => d !== today)
            return {
              ...habit,
              completed: false,
              completedDates: newCompletedDates,
              streak: Math.max(0, habit.streak - 1),
            }
          }
        }
        return habit
      }))
      localStorage.setItem('progressiq_habits', JSON.stringify(habits))
    }
  }

  const getStats = () => {
    const today = new Date().toISOString().split('T')[0]
    const completedToday = habits.filter(h => h.completedDates.includes(today)).length
    const completionRate = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0
    const longestStreak = Math.max(...habits.map(h => h.streak), 0)
    const habitsDone = habits.reduce((sum, h) => sum + h.completedDates.length, 0)

    return { completionRate, longestStreak, habitsDone }
  }

  return (
    <AppContext.Provider value={{
      goals,
      habits,
      darkMode,
      loading,
      error,
      toggleDarkMode,
      addGoal,
      updateGoal,
      deleteGoal,
      addHabit,
      updateHabit,
      deleteHabit,
      toggleHabit,
      getStats,
      refreshData,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

