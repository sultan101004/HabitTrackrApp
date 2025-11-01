import { NextResponse } from 'next/server'
import { getGoalModel } from '@/lib/models/Goal'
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
    const Goal = await getGoalModel()
    const body = await request.json()
    const { id } = params
    
    const goal = await Goal.findOneAndUpdate(
      { _id: id, userId: user.id },
      body,
      { new: true, runValidators: true }
    )
    
    if (!goal) {
      return NextResponse.json(
        { success: false, error: 'Goal not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ success: true, data: goal })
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
    const Goal = await getGoalModel()
    const { id } = params
    
    const goal = await Goal.findOneAndDelete({ _id: id, userId: user.id })
    
    if (!goal) {
      return NextResponse.json(
        { success: false, error: 'Goal not found' },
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
