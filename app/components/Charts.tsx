'use client'

import { useMemo } from 'react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Goal, Habit } from '../context/AppContext'

interface ChartsProps {
  goals: Goal[]
  habits: Habit[]
}

export default function Charts({ goals, habits }: ChartsProps) {
  // Prepare weekly habit completion data
  const weeklyData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const weekData = days.map(day => ({ name: day, completed: 0 }))
    
    const today = new Date()
    const currentDayOfWeek = today.getDay()
    
    // Get last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayIndex = date.getDay() === 0 ? 6 : date.getDay() - 1 // Convert Sunday to index 6
      
      const completions = habits.reduce((sum, habit) => {
        return sum + (habit.completedDates.includes(dateStr) ? 1 : 0)
      }, 0)
      
      weekData[dayIndex].completed = completions
    }
    
    return weekData
  }, [habits])

  // Prepare goal progress data
  const goalProgressData = useMemo(() => {
    return goals
      .filter(g => g.target && g.target > 0)
      .map(goal => ({
        name: goal.title.length > 15 ? goal.title.substring(0, 15) + '...' : goal.title,
        progress: Math.round((goal.progress / (goal.target || 100)) * 100),
        target: 100,
      }))
      .slice(0, 5) // Limit to 5 goals for readability
  }, [goals])

  // Prepare streak data
  const streakData = useMemo(() => {
    return habits
      .map(habit => ({
        name: habit.name.length > 12 ? habit.name.substring(0, 12) + '...' : habit.name,
        streak: habit.streak,
      }))
      .sort((a, b) => b.streak - a.streak)
      .slice(0, 5) // Top 5 streaks
  }, [habits])

  // Prepare monthly completion trend
  const monthlyData = useMemo(() => {
    const months = []
    const today = new Date()
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1)
      const monthName = date.toLocaleDateString('en-US', { month: 'short' })
      
      const monthStart = new Date(date.getFullYear(), date.getMonth(), 1)
      const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0)
      
      let completions = 0
      habits.forEach(habit => {
        habit.completedDates.forEach(dateStr => {
          const habitDate = new Date(dateStr)
          if (habitDate >= monthStart && habitDate <= monthEnd) {
            completions++
          }
        })
      })
      
      months.push({ name: monthName, completions })
    }
    
    return months
  }, [habits])

  if (habits.length === 0 && goals.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">
          Start tracking goals and habits to see your progress charts!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Weekly Habit Completion */}
      {habits.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Weekly Habit Completion
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis 
                dataKey="name" 
                stroke="#6b7280"
                className="dark:text-gray-400"
                tick={{ fill: 'currentColor' }}
              />
              <YAxis 
                stroke="#6b7280"
                className="dark:text-gray-400"
                tick={{ fill: 'currentColor' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Area 
                type="monotone" 
                dataKey="completed" 
                stroke="#3b82f6" 
                fillOpacity={1} 
                fill="url(#colorCompleted)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Goal Progress */}
      {goalProgressData.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Goal Progress
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={goalProgressData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis 
                type="number" 
                domain={[0, 100]}
                stroke="#6b7280"
                className="dark:text-gray-400"
                tick={{ fill: 'currentColor' }}
              />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={100}
                stroke="#6b7280"
                className="dark:text-gray-400"
                tick={{ fill: 'currentColor' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="progress" fill="#9333ea" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Streak Chart */}
      {streakData.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Top Streaks
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={streakData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis 
                dataKey="name" 
                stroke="#6b7280"
                className="dark:text-gray-400"
                tick={{ fill: 'currentColor' }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                stroke="#6b7280"
                className="dark:text-gray-400"
                tick={{ fill: 'currentColor' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="streak" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Monthly Trend */}
      {habits.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            6-Month Completion Trend
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis 
                dataKey="name" 
                stroke="#6b7280"
                className="dark:text-gray-400"
                tick={{ fill: 'currentColor' }}
              />
              <YAxis 
                stroke="#6b7280"
                className="dark:text-gray-400"
                tick={{ fill: 'currentColor' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Line 
                type="monotone" 
                dataKey="completions" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

