# 🚀 Quick Start - Get Running in 5 Minutes

## ✅ What's Already Done

- ✅ All code is complete and working
- ✅ Dependencies installed (`node_modules` exists)
- ✅ PWA icons generated
- ✅ All features implemented

## 🔧 Required Setup (Just One Step!)

### 1. Create `.env.local` File

Copy `.env.example` to `.env.local` and configure it:

**Option A: Quick Start (for testing without MongoDB)**
```bash
# Copy the example file
Copy-Item .env.example .env.local
```

Then edit `.env.local` and set at minimum:
```
NEXTAUTH_SECRET=your-random-secret-here-change-this
NEXTAUTH_URL=http://localhost:3000
```

**Note:** Without MongoDB, the app will use localStorage as fallback (data won't persist across devices).

**Option B: Full Setup (with MongoDB - Recommended)**

1. Get MongoDB URI from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas):
   - Sign up (free tier available)
   - Create a cluster
   - Get connection string

2. Create `.env.local`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/progressiq?retryWrites=true&w=majority
NEXTAUTH_SECRET=generate-random-secret-here
NEXTAUTH_URL=http://localhost:3000
OPENAI_API_KEY=  # Optional - leave empty for rule-based insights
```

3. Generate NEXTAUTH_SECRET:
   - Windows PowerShell: `[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))`
   - Or use online: https://generate-secret.vercel.app/32

## 🎬 Run the App

```bash
npm run dev
```

The app will start on `http://localhost:3000`

## 📱 Access from iPhone

1. Make sure iPhone and computer are on same Wi-Fi
2. Find your computer's IP (run `npm run get-ip`)
3. On iPhone Safari, go to: `http://YOUR_IP:3000`
4. Add to Home Screen for app-like experience

## ✅ Verification Checklist

Before running, verify:
- [ ] `.env.local` file exists
- [ ] `NEXTAUTH_SECRET` is set (required)
- [ ] `NEXTAUTH_URL` is set to `http://localhost:3000`
- [ ] MongoDB URI is set (optional but recommended)
- [ ] PWA icons exist in `public/` folder ✅

## 🐛 Troubleshooting

**"Please define the MONGODB_URI" error:**
- Set `MONGODB_URI` in `.env.local`, OR
- The app will use localStorage fallback (works, but data is local only)

**"NEXTAUTH_SECRET" error:**
- This is required! Generate a random string and add to `.env.local`

**Can't connect from iPhone:**
- Check Windows Firewall allows Node.js
- Verify both devices on same Wi-Fi
- Try `http://localhost:3000` on computer first

## 🎉 You're Ready!

Once `.env.local` is configured, just run `npm run dev` and you're good to go!

