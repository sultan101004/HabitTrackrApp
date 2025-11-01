import mongoose, { Schema, Document } from 'mongoose'
import dbConnect from '@/lib/db'

export interface IGoal extends Document {
  userId: mongoose.Types.ObjectId
  title: string
  progress: number
  streak: number
  target?: number
  createdAt: Date
  updatedAt: Date
}

const GoalSchema = new Schema<IGoal>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    streak: {
      type: Number,
      default: 0,
    },
    target: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
  }
)

export const Goal = mongoose.models.Goal || mongoose.model<IGoal>('Goal', GoalSchema)

// Helper function to get or create Goal model
export async function getGoalModel() {
  await dbConnect()
  return Goal
}

