# 📱 How to Open ProgressIQ on Your iPhone 13 Pro Max

## Step-by-Step Instructions

### Step 1: Start the Server
Make sure the development server is running on your computer:

```bash
npm run dev
```

You should see:
```
✓ Ready in X.Xs
- Local:        http://localhost:3000
- Network:      http://0.0.0.0:3000
```

### Step 2: Connect Your iPhone to the Same Wi-Fi
- Make sure your iPhone and computer are on the **same Wi-Fi network**

### Step 3: Find Your Computer's IP Address
Your detected IP address is: **192.168.100.235**

If this doesn't work, check your IP:
- **Windows**: Run `ipconfig` in PowerShell and look for "IPv4 Address"

### Step 4: Open on Your iPhone

1. **Open Safari** on your iPhone (not Chrome or other browsers)

2. **Type this address** in the address bar:
   ```
   http://192.168.100.235:3000
   ```
   ⚠️ Make sure to include `http://` at the beginning!

3. **Press Go** or Enter

4. The app should load! 🎉

### Step 5: Add to Home Screen (Optional but Recommended)

To make it feel like a native app:

1. Tap the **Share button** (square with arrow pointing up) at the bottom of Safari
2. Scroll down and tap **"Add to Home Screen"**
3. Customize the name if you want (or keep "ProgressIQ")
4. Tap **"Add"** in the top right
5. Now you'll see it on your home screen like a real app!

### Troubleshooting

**Can't connect?**
- ✅ Make sure the server is running (`npm run dev`)
- ✅ Check Windows Firewall - allow Node.js when prompted
- ✅ Verify both devices are on the same Wi-Fi
- ✅ Try `http://localhost:3000` on your computer first to verify it works

**IP address changed?**
- Run `ipconfig` in PowerShell
- Look for the "IPv4 Address" under your active network adapter
- Use that IP instead of 192.168.100.235

**Still not working?**
- Make sure you're using Safari (not Chrome)
- Check that port 3000 isn't blocked by firewall
- Try turning off VPN if you have one active

---

**Your IP Address:** `192.168.100.235`  
**URL to use:** `http://192.168.100.235:3000`

Enjoy ProgressIQ on your iPhone! 📱✨

