import { NextResponse } from 'next/server'
import { getUserModel } from '@/lib/models/User'
import bcrypt from 'bcryptjs'
import dbConnect from '@/lib/db'

export async function POST(request: Request) {
  try {
    // Check if MongoDB is configured
    const mongoUri = process.env.MONGODB_URI
    if (!mongoUri || mongoUri.includes('your-mongodb-connection-string') || mongoUri.trim() === '') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Database not configured. Please set MONGODB_URI in .env.local. See DATABASE_SETUP.md for instructions.' 
        },
        { status: 503 }
      )
    }

    await dbConnect()
    const User = await getUserModel()
    const body = await request.json()
    
    const { email, password, name } = body

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() })
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User already exists with this email' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const user = await User.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      name: name || email.split('@')[0],
    })

    return NextResponse.json(
      { 
        success: true, 
        data: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
        }
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Registration error:', error)
    
    // Check for MongoDB connection errors
    if (error.message?.includes('mongodb://') || error.message?.includes('mongodb+srv://')) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid MongoDB connection string. Please check your MONGODB_URI in .env.local. It must start with "mongodb://" or "mongodb+srv://".' 
        },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { success: false, error: error.message || 'Registration failed' },
      { status: 500 }
    )
  }
}

