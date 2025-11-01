import { NextResponse } from 'next/server'
import { getGoalModel } from '@/lib/models/Goal'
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
      const Goal = await getGoalModel()
      const goals = await Goal.find({ userId: user.id }).sort({ createdAt: -1 })
      return NextResponse.json({ success: true, data: goals })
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
      const Goal = await getGoalModel()
      const body = await request.json()
      
      const goal = await Goal.create({
        userId: user.id,
        title: body.title,
        progress: body.progress || 0,
        streak: body.streak || 0,
        target: body.target || 100,
      })
      
      return NextResponse.json({ success: true, data: goal }, { status: 201 })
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

