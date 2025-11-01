import { NextResponse } from 'next/server'
import { getHabitModel } from '@/lib/models/Habit'
import { getCurrentUser } from '@/lib/auth'
import dbConnect from '@/lib/db'

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    try {
      await dbConnect()
      const Habit = await getHabitModel()
      const habits = await Habit.find({ userId: user.id }).sort({ createdAt: -1 })
      return NextResponse.json({ success: true, data: habits })
    } catch (dbError: any) {
      // If MongoDB not configured, return empty array (frontend will use localStorage)
      if (dbError.message?.includes('MongoDB URI not configured')) {
        return NextResponse.json({ success: true, data: [] })
      }
      throw dbError
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    try {
      await dbConnect()
      const Habit = await getHabitModel()
      const body = await request.json()
      
      const habit = await Habit.create({
        userId: user.id,
        name: body.name,
        completed: false,
        streak: 0,
        completedDates: [],
      })
      
      return NextResponse.json({ success: true, data: habit }, { status: 201 })
    } catch (dbError: any) {
      if (dbError.message?.includes('MongoDB URI not configured')) {
        return NextResponse.json(
          { success: false, error: 'Database not configured. Please set MONGODB_URI in .env.local' },
          { status: 503 }
        )
      }
      throw dbError
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    )
  }
}

