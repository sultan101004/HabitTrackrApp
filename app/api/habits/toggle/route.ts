import { NextResponse } from 'next/server'
import { getHabitModel } from '@/lib/models/Habit'
import { getCurrentUser } from '@/lib/auth'
import dbConnect from '@/lib/db'

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    await dbConnect()
    const Habit = await getHabitModel()
    const { id } = await request.json()
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Habit ID is required' },
        { status: 400 }
      )
    }
    
    const habit = await Habit.findOne({ _id: id, userId: user.id })
    if (!habit) {
      return NextResponse.json(
        { success: false, error: 'Habit not found' },
        { status: 404 }
      )
    }
    
    const today = new Date().toISOString().split('T')[0]
    const hasCompletedToday = habit.completedDates.includes(today)
    
    if (!hasCompletedToday) {
      // Mark as completed today
      const newCompletedDates = [...habit.completedDates, today]
      const sortedDates = [...newCompletedDates].sort().reverse()
      
      // Calculate new streak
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
      
      habit.completed = true
      habit.completedDates = newCompletedDates
      habit.streak = streak
    } else {
      // Unmark today
      const newCompletedDates = habit.completedDates.filter((d: string) => d !== today)
      habit.completed = false
      habit.completedDates = newCompletedDates
      habit.streak = Math.max(0, habit.streak - 1)
    }
    
    await habit.save()
    
    return NextResponse.json({ success: true, data: habit })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    )
  }
}

