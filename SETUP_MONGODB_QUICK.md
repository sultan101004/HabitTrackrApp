# 🚀 Quick MongoDB Setup for ProgressIQ

## The Issue
You're seeing: *"Invalid scheme, expected connection string to start with 'mongodb://' or 'mongodb+srv://'"*

This means MongoDB isn't configured yet. Registration/login requires MongoDB.

## ✅ Quick Setup (5 minutes)

### Step 1: Get Free MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up (free, no credit card needed)
3. Create a free cluster (M0 Sandbox - always free)
4. Choose a cloud provider and region closest to you

### Step 2: Get Your Connection String

1. In MongoDB Atlas dashboard, click **"Connect"** button on your cluster
2. Choose **"Connect your application"**
3. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<username>` with your MongoDB username
5. Replace `<password>` with your MongoDB password
6. Add database name: `/progressiq` before the `?`
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/progressiq?retryWrites=true&w=majority
   ```

### Step 3: Configure Network Access

1. In MongoDB Atlas, go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - Or add your specific IP address
4. Click **"Confirm"**

### Step 4: Update .env.local

Open `.env.local` and replace this line:
```
MONGODB_URI=your-mongodb-connection-string-here
```

With your actual connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/progressiq?retryWrites=true&w=majority
```

**⚠️ Important:** 
- Replace `username` with your actual MongoDB username
- Replace `password` with your actual MongoDB password
- Keep the rest of the string as-is

### Step 5: Restart Your Server

1. Stop the dev server (Ctrl+C)
2. Start it again:
   ```bash
   npm run dev
   ```

### Step 6: Try Registration Again

Now try creating your account - it should work! 🎉

## 🔍 Verify Your Connection String Format

✅ **Correct:**
```
mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/progressiq?retryWrites=true&w=majority
```

❌ **Wrong:**
```
mongodb+srv://<username>:<password>@cluster0.abc123.mongodb.net/progressiq
```
(Don't include the `<` and `>` brackets)

❌ **Wrong:**
```
your-mongodb-connection-string-here
```
(This is just the placeholder)

## 🆘 Still Having Issues?

1. **Check your .env.local file:**
   - Make sure `MONGODB_URI=` starts on a new line
   - No quotes around the connection string
   - No extra spaces

2. **Test connection string:**
   - Make sure it starts with `mongodb://` or `mongodb+srv://`
   - Verify username and password are correct (no special characters that need encoding)

3. **Check Network Access:**
   - In MongoDB Atlas, make sure your IP is allowed

4. **Restart server:**
   - After changing .env.local, always restart with `npm run dev`

---

**Need more help?** See the full guide in `DATABASE_SETUP.md`

