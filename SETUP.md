# 🚀 Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including Next.js, React, Tailwind CSS, and other dependencies.

## Step 2: Start the Development Server

```bash
npm run dev
```

The server will start on `http://0.0.0.0:3000`, making it accessible from your local network.

## Step 3: Access from Your iPhone 13 Pro Max

1. **Make sure both devices are on the same Wi-Fi network**

2. **Find your computer's IP address** (or use the detected one: `192.168.100.235`)

3. **On your iPhone:**
   - Open Safari
   - Type in the address bar: `http://192.168.100.235:3000`
   - Replace with your actual IP if different

4. **Add to Home Screen (optional but recommended):**
   - Tap the Share button (square with arrow)
   - Scroll down and tap "Add to Home Screen"
   - Customize the name if you want
   - Tap "Add"
   - Now you can launch it like a native app!

## Step 4: Test It Out! 📱

- Tap habits to mark them complete ✅
- View your goal progress
- Check out the AI insights
- Explore the beautiful UI optimized for your iPhone!

## Troubleshooting

**Can't connect from iPhone?**
- Make sure Windows Firewall allows Node.js (you'll get a prompt)
- Verify both devices are on the same Wi-Fi
- Try using `localhost:3000` on your computer first to verify it's working

**IP address changed?**
- Run `npm run get-ip` to get your current IP
- Or run `ipconfig` in PowerShell and look for IPv4 Address

**Port already in use?**
- Kill the process using port 3000
- Or change the port in package.json scripts (add `-p 3001`)

## Next Steps

Once it's working, you can:
- Customize the goals and habits
- Add real database integration
- Connect to an AI API for insights
- Add user authentication
- Deploy to Vercel for public access!

---

**Enjoy building with ProgressIQ! 🎯**

