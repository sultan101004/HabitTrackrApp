'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { TrendingUp, Target, CheckCircle2, BarChart3, Calendar, Award, LogOut, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'
import ThemeToggle from '../components/ThemeToggle'
import Charts from '../components/Charts'
import Link from 'next/link'

export default function ProfilePage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { goals, habits, getStats } = useApp()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    await signOut({ redirect: false })
    router.push('/login')
  }
  const stats = getStats()
  const today = new Date().toISOString().split('T')[0]
  const completedToday = habits.filter(h => h.completedDates.includes(today)).length

  const totalGoals = goals.length
  const activeGoals = goals.filter(g => g.progress < (g.target || 100)).length
  const completedGoals = goals.filter(g => g.progress >= (g.target || 100)).length

  const totalHabits = habits.length
  const avgStreak = habits.length > 0
    ? Math.round(habits.reduce((sum, h) => sum + h.streak, 0) / habits.length)
    : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 safe-top safe-bottom">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 safe-top">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-500" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ProgressIQ
            </h1>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 pb-24 safe-bottom">
        {/* Profile Header */}
        <div className="mt-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Profile</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Your progress overview</p>
            </div>
            <ThemeToggle />
          </div>

          {/* User Info Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                  {session?.user?.name || 'User'}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {session?.user?.email}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg font-medium hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <LogOut className="w-5 h-5" />
              {loggingOut ? 'Signing out...' : 'Sign Out'}
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-blue-500" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Goals</p>
            </div>
            <p className="text-3xl font-bold text-blue-600">{totalGoals}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activeGoals} active</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-5 h-5 text-purple-500" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Habits</p>
            </div>
            <p className="text-3xl font-bold text-purple-600">{totalHabits}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{completedToday} done today</p>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="space-y-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Statistics</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Completion Rate</span>
                <span className="text-xl font-bold text-blue-600">{stats.completionRate}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Longest Streak</span>
                <span className="text-xl font-bold text-purple-600">{stats.longestStreak} days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Average Streak</span>
                <span className="text-xl font-bold text-green-600">{avgStreak} days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Habits Done</span>
                <span className="text-xl font-bold text-orange-600">{stats.habitsDone}</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-yellow-500" />
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Achievements</h3>
            </div>
            <div className="space-y-3">
              {completedGoals > 0 && (
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-100">Goal Master</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Completed {completedGoals} goal{completedGoals !== 1 ? 's' : ''}</p>
                  </div>
                </div>
              )}
              {stats.longestStreak >= 7 && (
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <Award className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-100">Week Warrior</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">7+ day streak achieved!</p>
                  </div>
                </div>
              )}
              {stats.longestStreak >= 30 && (
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Award className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-100">Monthly Master</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">30+ day streak achieved!</p>
                  </div>
                </div>
              )}
              {stats.completionRate === 100 && habits.length > 0 && (
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <Award className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-100">Perfect Day</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Completed all habits today!</p>
                  </div>
                </div>
              )}
              {completedGoals === 0 && stats.longestStreak < 7 && (
                <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">
                  Keep going! Complete goals and build streaks to unlock achievements.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="mb-6">
          <Charts goals={goals} habits={habits} />
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <Link
            href="/goals"
            className="block bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-700 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-blue-500" />
                <span className="font-medium text-gray-800 dark:text-gray-100">Manage Goals</span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">→</span>
            </div>
          </Link>

          <Link
            href="/habits"
            className="block bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-700 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-purple-500" />
                <span className="font-medium text-gray-800 dark:text-gray-100">Manage Habits</span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">→</span>
            </div>
          </Link>
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}

