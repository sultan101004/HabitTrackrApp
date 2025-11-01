import { NextResponse } from 'next/server'
import { getHabitModel } from '@/lib/models/Habit'
import { getCurrentUser } from '@/lib/auth'
import dbConnect from '@/lib/db'

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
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
    const body = await request.json()
    const { id } = params
    
    const habit = await Habit.findOneAndUpdate(
      { _id: id, userId: user.id },
      body,
      { new: true, runValidators: true }
    )
    
    if (!habit) {
      return NextResponse.json(
        { success: false, error: 'Habit not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ success: true, data: habit })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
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
    const { id } = params
    
    const habit = await Habit.findOneAndDelete({ _id: id, userId: user.id })
    
    if (!habit) {
      return NextResponse.json(
        { success: false, error: 'Habit not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ success: true, data: {} })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    )
  }
}
