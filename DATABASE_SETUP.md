# Database Setup Guide

## MongoDB Atlas (Free Cloud Database)

ProgressIQ now uses MongoDB for data persistence! Here's how to set it up:

### Step 1: Create a MongoDB Atlas Account (Free)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account
3. Create a free cluster (M0 Sandbox - always free)
4. Choose a cloud provider and region closest to you

### Step 2: Get Your Connection String

1. In MongoDB Atlas, click **"Connect"** on your cluster
2. Choose **"Connect your application"**
3. Copy the connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
4. Replace `<password>` with your database password
5. Add a database name at the end: `/progressiq?retryWrites=true&w=majority`

### Step 3: Set Up Environment Variables

1. Create a file named `.env.local` in your project root
2. Add your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/progressiq?retryWrites=true&w=majority
NEXTAUTH_SECRET=your-super-secret-key-here-generate-a-random-string
NEXTAUTH_URL=http://localhost:3000
```

**Important**: 
- Replace `username` with your MongoDB username
- Replace `password` with your MongoDB password
- Replace `cluster` with your actual cluster name
- Never commit `.env.local` to Git (it's already in .gitignore)

### Step 4: Configure Network Access

1. In MongoDB Atlas, go to **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - Or add your specific IP addresses
4. Save

### Step 5: Install Dependencies & Restart

```bash
npm install
npm run dev
```

## Features

✅ **All data is saved to MongoDB**
- Goals persist across devices
- Habits persist across devices
- No more localStorage limitations
- Data survives browser clears

✅ **API Routes Created**:
- `GET /api/goals` - Get all goals
- `POST /api/goals` - Create a goal
- `PUT /api/goals/[id]` - Update a goal
- `DELETE /api/goals/[id]` - Delete a goal
- `GET /api/habits` - Get all habits
- `POST /api/habits` - Create a habit
- `PUT /api/habits/[id]` - Update a habit
- `DELETE /api/habits/[id]` - Delete a habit
- `POST /api/habits/toggle` - Toggle habit completion

## Alternative: Local MongoDB (For Development)

If you prefer to run MongoDB locally:

1. Install MongoDB Community Edition
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/progressiq`

## Testing the Connection

Once set up, the app will automatically:
- Connect to MongoDB on first API call
- Create collections automatically
- Save all your data

The app will work with localStorage as a fallback if MongoDB isn't configured, but with MongoDB you get persistent storage!

---

**Need help?** The app will still work without MongoDB (uses localStorage), but adding MongoDB makes it production-ready! 🚀

