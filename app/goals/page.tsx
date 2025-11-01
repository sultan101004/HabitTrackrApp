'use client'

import { useState } from 'react'
import { Target, Plus, Edit2, Trash2, TrendingUp } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'
import Modal from '../components/Modal'
import ThemeToggle from '../components/ThemeToggle'
import Link from 'next/link'

export default function GoalsPage() {
  const { goals, addGoal, updateGoal, deleteGoal } = useApp()
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formTitle, setFormTitle] = useState('')
  const [formProgress, setFormProgress] = useState('0')
  const [formTarget, setFormTarget] = useState('100')

  const handleOpenAdd = () => {
    setFormTitle('')
    setFormProgress('0')
    setFormTarget('100')
    setEditingId(null)
    setShowAddModal(true)
  }

  const handleOpenEdit = (goal: typeof goals[0]) => {
    setFormTitle(goal.title)
    setFormProgress(goal.progress.toString())
    setFormTarget((goal.target || 100).toString())
    setEditingId(goal.id)
    setShowAddModal(true)
  }

  const handleSave = async () => {
    if (!formTitle.trim()) return

    if (editingId) {
      await updateGoal(editingId, {
        title: formTitle,
        progress: parseInt(formProgress) || 0,
        target: parseInt(formTarget) || 100,
      })
    } else {
      await addGoal({
        title: formTitle,
        progress: parseInt(formProgress) || 0,
        streak: 0,
        target: parseInt(formTarget) || 100,
      })
    }

    setShowAddModal(false)
    setEditingId(null)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      deleteGoal(id)
    }
  }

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
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={handleOpenAdd}
              className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors"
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
            <Target className="w-6 h-6 text-blue-500" />
            My Goals
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{goals.length} active goal{goals.length !== 1 ? 's' : ''}</p>
        </div>

        {goals.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-700 shadow-lg">
            <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">No goals yet</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Start tracking your progress by creating your first goal!</p>
            <button
              onClick={handleOpenAdd}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              Add Your First Goal
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {goals.map((goal) => (
              <div key={goal.id} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-lg mb-1">{goal.title}</h3>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                        {goal.streak} day streak
                      </span>
                      {goal.target && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Target: {goal.target}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenEdit(goal)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                    <button
                      onClick={() => handleDelete(goal.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden mb-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(goal.progress, goal.target || 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{goal.progress}% complete</p>
                  {goal.target && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{goal.progress} / {goal.target}</p>
                  )}
                </div>
              </div>
            ))}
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
        title={editingId ? 'Edit Goal' : 'Add New Goal'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Goal Title
            </label>
            <input
              type="text"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              placeholder="e.g., Exercise Daily"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Progress (%)
            </label>
            <input
              type="number"
              value={formProgress}
              onChange={(e) => setFormProgress(e.target.value)}
              min="0"
              max="100"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target Value
            </label>
            <input
              type="number"
              value={formTarget}
              onChange={(e) => setFormTarget(e.target.value)}
              placeholder="100"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={handleSave}
            className="w-full py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            {editingId ? 'Update Goal' : 'Add Goal'}
          </button>
        </div>
      </Modal>
    </div>
  )
}

