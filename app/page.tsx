'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Target, TrendingUp, Sparkles, CheckCircle2, Plus, Edit2, Trash2 } from 'lucide-react'
import { useApp } from './context/AppContext'
import BottomNav from './components/BottomNav'
import Modal from './components/Modal'
import ThemeToggle from './components/ThemeToggle'

export default function Home() {
  const { goals, habits, toggleHabit, deleteGoal, deleteHabit, addGoal, addHabit, getStats } = useApp()
  const [showAddGoalModal, setShowAddGoalModal] = useState(false)
  const [showAddHabitModal, setShowAddHabitModal] = useState(false)
  const [newGoalTitle, setNewGoalTitle] = useState('')
  const [newGoalTarget, setNewGoalTarget] = useState('100')
  const [newHabitName, setNewHabitName] = useState('')
  const [aiInsight, setAiInsight] = useState<string>('')
  const [loadingInsight, setLoadingInsight] = useState(true)

  const stats = getStats()
  const today = new Date().toISOString().split('T')[0]
  const completedToday = habits.filter(h => h.completedDates.includes(today)).length

  // Fetch AI insights from API with timeout
  useEffect(() => {
    const fetchInsights = async () => {
      try {
        setLoadingInsight(true)
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 3000) // 3 second timeout
        
        try {
          const res = await fetch('/api/insights', { signal: controller.signal })
          clearTimeout(timeoutId)
          const data = await res.json()
          if (data.success && data.data.insights.length > 0) {
            setAiInsight(data.data.insights[0])
          } else {
            throw new Error('No insights returned')
          }
        } catch (fetchError: any) {
          clearTimeout(timeoutId)
          if (fetchError.name === 'AbortError') {
            throw new Error('timeout')
          }
          throw fetchError
        }
      } catch (error) {
        // Fallback insight on error/timeout
        const fallback = habits.length > 0 && completedToday === habits.length 
          ? "Amazing! You've completed all habits today! 🎉"
          : habits.length > 0 && completedToday > 0
          ? `Great progress! You've completed ${completedToday} of ${habits.length} habits today!`
          : "Start your day strong by completing your first habit!"
        setAiInsight(fallback)
      } finally {
        setLoadingInsight(false)
      }
    }

    fetchInsights()
  }, [goals, habits, completedToday])

  const handleAddGoal = async () => {
    if (newGoalTitle.trim()) {
      await addGoal({
        title: newGoalTitle,
        progress: 0,
        streak: 0,
        target: parseInt(newGoalTarget) || 100,
      })
      setNewGoalTitle('')
      setNewGoalTarget('100')
      setShowAddGoalModal(false)
    }
  }

  const handleAddHabit = async () => {
    if (newHabitName.trim()) {
      await addHabit({
        name: newHabitName,
      })
      setNewHabitName('')
      setShowAddHabitModal(false)
    }
  }

  const handleDeleteGoal = async (id: string) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      await deleteGoal(id)
    }
  }

  const handleDeleteHabit = async (id: string) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      await deleteHabit(id)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 safe-top safe-bottom">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 safe-top">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ProgressIQ
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button 
              onClick={() => setShowAddGoalModal(true)}
              className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 pb-24 safe-bottom">
        {/* AI Insights Card */}
        <div className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5" />
            <h2 className="text-lg font-semibold">AI Insights</h2>
          </div>
          {loadingInsight ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <p className="text-blue-50 text-sm">Analyzing your progress...</p>
            </div>
          ) : (
            <p className="text-blue-50 text-sm leading-relaxed">
              {aiInsight}
            </p>
          )}
        </div>

        {/* Goals Section */}
        <section className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-500" />
              Goals
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">{goals.length} active</span>
              <Link href="/goals" className="text-sm text-blue-500 dark:text-blue-400 font-medium">View All</Link>
            </div>
          </div>
          
          <div className="space-y-4">
            {goals.slice(0, 3).map((goal) => (
              <div key={goal.id} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">{goal.title}</h3>
                  <span className="text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                    {goal.streak} days
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{goal.progress}% complete</p>
              </div>
            ))}
            {goals.length === 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400 mb-4">No goals yet</p>
                <button
                  onClick={() => setShowAddGoalModal(true)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  Add Your First Goal
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Habits Section */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-purple-500" />
              Today's Habits
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">{completedToday}/{habits.length} done</span>
              <Link href="/habits" className="text-sm text-purple-500 dark:text-purple-400 font-medium">View All</Link>
            </div>
          </div>
          
          <div className="space-y-3">
            {habits.slice(0, 3).map((habit) => {
              const isCompletedToday = habit.completedDates.includes(today)
              return (
                <button
                  key={habit.id}
                  onClick={() => toggleHabit(habit.id)}
                  className={`w-full bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border-2 transition-all ${
                    isCompletedToday 
                      ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20' 
                      : 'border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isCompletedToday 
                          ? 'bg-green-500 border-green-500' 
                          : 'border-gray-300 dark:border-gray-600'
                      }`}>
                        {isCompletedToday && (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div className="text-left">
                        <p className={`font-medium ${
                          isCompletedToday ? 'text-gray-600 dark:text-gray-400 line-through' : 'text-gray-800 dark:text-gray-100'
                        }`}>
                          {habit.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          {habit.streak} day streak 🔥
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
            {habits.length === 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400 mb-4">No habits yet</p>
                <button
                  onClick={() => setShowAddHabitModal(true)}
                  className="px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-colors"
                >
                  Add Your First Habit
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Stats Card */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">This Week</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.completionRate}%</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Completion</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.longestStreak}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Day Streak</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.habitsDone}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Habits Done</p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Add Goal Modal */}
      <Modal
        isOpen={showAddGoalModal}
        onClose={() => {
          setShowAddGoalModal(false)
          setNewGoalTitle('')
          setNewGoalTarget('100')
        }}
        title="Add New Goal"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Goal Title
            </label>
            <input
              type="text"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder="e.g., Exercise Daily"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target (optional)
            </label>
            <input
              type="number"
              value={newGoalTarget}
              onChange={(e) => setNewGoalTarget(e.target.value)}
              placeholder="100"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={handleAddGoal}
            className="w-full py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            Add Goal
          </button>
        </div>
      </Modal>

      {/* Add Habit Modal */}
      <Modal
        isOpen={showAddHabitModal}
        onClose={() => {
          setShowAddHabitModal(false)
          setNewHabitName('')
        }}
        title="Add New Habit"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Habit Name
            </label>
            <input
              type="text"
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              placeholder="e.g., Morning Meditation"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              autoFocus
            />
          </div>
          <button
            onClick={handleAddHabit}
            className="w-full py-3 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-colors"
          >
            Add Habit
          </button>
        </div>
      </Modal>
    </div>
  )
}