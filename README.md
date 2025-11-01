# ProgressIQ 🚀

**AI-Powered Personal Development Tracker & Goal Achievement Platform**

A beautiful, mobile-first web application that helps you track goals, build habits, and achieve success with AI-powered insights. Optimized for iPhone and works great on all devices!

## ✨ Features

- 🎯 **Goal Tracking** - Set and track multiple goals with progress visualization
- ✅ **Habit Management** - Daily habit tracking with streak counters
- 🤖 **AI Insights** - Smart recommendations based on your progress patterns
- 📊 **Progress Analytics** - Visual charts and statistics
- 📱 **Mobile-First** - Optimized for iPhone 13 Pro Max and all mobile devices
- 🔒 **PWA Support** - Install as an app on your iPhone
- 🎨 **Beautiful UI** - Modern, gradient-based design with smooth animations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. **Access from your iPhone:**

   - Make sure your iPhone and computer are on the same Wi-Fi network
   - Your detected IP address is: **192.168.100.235**
   - On your iPhone, open Safari and go to:
     ```
     http://192.168.100.235:3000
     ```
   - **Note**: If this doesn't work, run `ipconfig` in PowerShell and look for your "IPv4 Address"

4. **Add to Home Screen (iPhone):**
   - Tap the Share button in Safari
   - Tap "Add to Home Screen"
   - The app will now work like a native app!

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Database**: MongoDB (Mongoose)
- **Auth**: NextAuth.js

## 📱 Mobile Optimization

- Responsive design optimized for iPhone 13 Pro Max (390×844px)
- Safe area insets for notch support
- Touch-friendly tap targets (44px minimum)
- PWA manifest for app-like experience
- Smooth animations and transitions

## 📋 Setup

### Environment Variables

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Configure your environment variables in `.env.local`:
   - `MONGODB_URI`: Your MongoDB connection string (get from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
   - `NEXTAUTH_SECRET`: Generate a random secret (use `openssl rand -base64 32`)
   - `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for dev)
   - `OPENAI_API_KEY`: (Optional) For enhanced AI insights

### Generate PWA Icons

Run the icon generator script:
```bash
node scripts/generate-icons.js
```

Or open `public/icon-generator.html` in your browser to generate icons manually.

## ✅ Completed Features

- ✅ User authentication (NextAuth.js)
- ✅ Database integration (MongoDB)
- ✅ AI-powered insights API (rule-based + optional OpenAI)
- ✅ Data persistence (MongoDB with localStorage fallback)
- ✅ Advanced analytics (Charts using Recharts)
- ✅ PWA icons and manifest

## 🎯 Future Enhancements

- [ ] Social features (sharing goals/habits)
- [ ] Push notifications (reminders)
- [ ] Export/Import data
- [ ] Goal categories and tags

## 📄 License

MIT

---

Built with ❤️ for personal development and portfolio showcase.

