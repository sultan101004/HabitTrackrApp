# 🚀 Deploy ProgressIQ - Share with Friends

## Option 1: Deploy to Vercel (Recommended - Free & Easy) ⭐

**Best for:** Permanent sharing, production-ready

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub (easiest) or email
3. It's free!

### Step 2: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 3: Deploy
```bash
# In your project folder
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? (choose your account)
# - Link to existing project? N
# - Project name? progressiq (or any name)
# - Directory? ./ (current directory)
# - Override settings? N
```

### Step 4: Configure Environment Variables
1. Go to your Vercel dashboard: https://vercel.com/dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add these variables:
   ```
   MONGODB_URI=mongodb+srv://sultanbarak77_db_user:CRfADnNbxXB7ho5G@cluster0.o6uuhja.mongodb.net/progressiq?retryWrites=true&w=majority
   NEXTAUTH_SECRET=your-same-secret-from-env-local
   NEXTAUTH_URL=https://your-project-name.vercel.app
   OPENAI_API_KEY= (optional)
   ```
5. Click **Save**

### Step 5: Update MongoDB Network Access
1. Go to MongoDB Atlas → Network Access
2. Click **"+ ADD IP ADDRESS"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
4. This allows connections from Vercel servers

### Step 6: Redeploy
1. Go to your project in Vercel dashboard
2. Click **"Deployments"** tab
3. Click **"Redeploy"** (to pick up environment variables)

### Step 7: Share Your Link!
Your app will be live at: `https://your-project-name.vercel.app`

🎉 **Done!** Share this link with your friend!

---

## Option 2: Quick Tunnel with ngrok (Temporary)

**Best for:** Quick testing, temporary sharing (free tier limited)

### Step 1: Install ngrok
1. Go to https://ngrok.com
2. Sign up (free)
3. Download ngrok
4. Add to PATH or use full path

### Step 2: Start Your Server
```bash
npm run dev
```

### Step 3: Create Tunnel
```bash
# In a new terminal
ngrok http 3000
```

### Step 4: Share the URL
ngrok will give you a URL like: `https://abc123.ngrok.io`
- Share this with your friend
- **Note:** Free tier gives random URLs that change each time

### Step 5: Update MongoDB Network Access
1. MongoDB Atlas → Network Access
2. Add IP: Use "Allow Access from Anywhere" or your friend's IP

### Step 6: Update NEXTAUTH_URL (temporary)
In `.env.local`:
```
NEXTAUTH_URL=https://your-ngrok-url.ngrok.io
```
Restart server after changing this.

⚠️ **Limitations:**
- Free ngrok URLs expire/disconnect after inactivity
- Not suitable for long-term use
- Limited connections on free tier

---

## Option 3: Deploy to Other Platforms

### Railway
- Go to https://railway.app
- Connect GitHub repo
- Add environment variables
- Deploy automatically

### Render
- Go to https://render.com
- New Web Service
- Connect repo
- Set build command: `npm install && npm run build`
- Set start command: `npm start`

### Netlify
- Go to https://netlify.com
- Drag and drop your `out` folder (after `npm run build`)

---

## ⚠️ Important Security Notes

1. **MongoDB Password**: Your connection string includes your password. Consider:
   - Creating a new database user for production
   - Using environment variables (never commit passwords to git)

2. **NEXTAUTH_SECRET**: Use a strong, unique secret in production

3. **Environment Variables**: Always use environment variables, never hardcode secrets

---

## 🎯 Quick Comparison

| Option | Setup Time | Cost | Permanent | Best For |
|--------|-----------|------|-----------|----------|
| **Vercel** | 5 min | Free | ✅ Yes | Production, sharing |
| **ngrok** | 2 min | Free | ❌ No | Quick testing |
| **Railway** | 5 min | Free tier | ✅ Yes | Alternative to Vercel |

---

## ✅ Recommended: Vercel

**Why Vercel?**
- ✅ Made by Next.js creators (perfect fit!)
- ✅ Free tier is generous
- ✅ Automatic HTTPS
- ✅ Global CDN (fast everywhere)
- ✅ Easy deployments from Git
- ✅ Custom domains support

**Quick Deploy Command:**
```bash
npm install -g vercel
vercel
# Follow prompts, then share the URL!
```

Your friend will be able to access your app from anywhere! 🚀

