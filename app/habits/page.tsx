'use client'

import { useState } from 'react'
import { CheckCircle2, Plus, Edit2, Trash2, TrendingUp } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'
import Modal from '../components/Modal'
import ThemeToggle from '../components/ThemeToggle'
import Link from 'next/link'

export default function HabitsPage() {
  const { habits, addHabit, updateHabit, deleteHabit, toggleHabit } = useApp()
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formName, setFormName] = useState('')

  const today = new Date().toISOString().split('T')[0]
  const completedToday = habits.filter(h => h.completedDates.includes(today)).length

  const handleOpenAdd = () => {
    setFormName('')
    setEditingId(null)
    setShowAddModal(true)
  }

  const handleOpenEdit = (habit: typeof habits[0]) => {
    setFormName(habit.name)
    setEditingId(habit.id)
    setShowAddModal(true)
  }

  const handleSave = async () => {
    if (!formName.trim()) return

    if (editingId) {
      await updateHabit(editingId, {
        name: formName,
      })
    } else {
      await addHabit({
        name: formName,
      })
    }

    setShowAddModal(false)
    setEditingId(null)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      deleteHabit(id)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 safe-top safe-bottom">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 safe-top">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-500" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ProgressIQ
            </h1>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={handleOpenAdd}
              className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center shadow-lg hover:bg-purple-600 transition-colors"
            >
              <Plus className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 pb-24 safe-bottom">
        <div className="mt-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-purple-500" />
            My Habits
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {completedToday} of {habits.length} completed today
          </p>
        </div>

        {habits.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-700 shadow-lg">
            <CheckCircle2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">No habits yet</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Build consistency by creating your first habit!</p>
            <button
              onClick={handleOpenAdd}
              className="px-6 py-3 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-colors"
            >
              Add Your First Habit
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {habits.map((habit) => {
              const isCompletedToday = habit.completedDates.includes(today)
              return (
                <div
                  key={habit.id}
                  className={`bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border-2 ${
                    isCompletedToday
                      ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-100 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleHabit(habit.id)}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        isCompletedToday
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'
                      } transition-all`}
                    >
                      {isCompletedToday && (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      )}
                    </button>
                    <div className="flex-1">
                      <p className={`font-medium ${
                        isCompletedToday ? 'text-gray-600 dark:text-gray-400 line-through' : 'text-gray-800 dark:text-gray-100'
                      }`}>
                        {habit.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {habit.streak} day streak 🔥
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleOpenEdit(habit)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </button>
                      <button
                        onClick={() => handleDelete(habit.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          setEditingId(null)
        }}
        title={editingId ? 'Edit Habit' : 'Add New Habit'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Habit Name
            </label>
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="e.g., Morning Meditation"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              autoFocus
            />
          </div>
          <button
            onClick={handleSave}
            className="w-full py-3 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-colors"
          >
            {editingId ? 'Update Habit' : 'Add Habit'}
          </button>
        </div>
      </Modal>
    </div>
  )
}

