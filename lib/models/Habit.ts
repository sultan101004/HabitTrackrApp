import mongoose, { Schema, Document } from 'mongoose'
import dbConnect from '@/lib/db'

export interface IHabit extends Document {
  userId: mongoose.Types.ObjectId
  name: string
  completed: boolean
  streak: number
  completedDates: string[]
  createdAt: Date
  updatedAt: Date
}

const HabitSchema = new Schema<IHabit>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    streak: {
      type: Number,
      default: 0,
    },
    completedDates: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
)

export const Habit = mongoose.models.Habit || mongoose.model<IHabit>('Habit', HabitSchema)

// Helper function to get or create Habit model
export async function getHabitModel() {
  await dbConnect()
  return Habit
}

