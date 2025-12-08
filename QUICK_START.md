# 🚀 Quick Start - Get Running in 5 Minutes!

## ⚠️ IMPORTANT: Security First!

**Your API key was exposed in chat. Please:**
1. Go to https://aistudio.google.com/app/apikey
2. **DELETE** the old key (ends with ...DYv8)
3. **CREATE** a new key
4. Use the new key below

---

## 📝 Step 1: Add Your API Keys

Open `.env.local` (already created for you) and replace the placeholders:

### Gemini API Key (Required for AI features)
```env
VITE_GEMINI_API_KEY=AIza... (paste your NEW key here)
```

**Get it here:** https://aistudio.google.com/app/apikey
- Click "Create API key"
- Copy the key
- Paste above

### Firebase Config (Required for auth & database)
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

**Get it here:** https://console.firebase.google.com/
1. Create project
2. Enable Authentication (Email + Google)
3. Create Firestore (test mode)
4. Register web app
5. Copy config values

---

## 🏃 Step 2: Run the App

```bash
# Make sure dependencies are installed
npm install

# Start dev server
npm run dev
```

The app will open at **http://localhost:3000**

---

## ✅ Step 3: Test It!

1. **Landing Page** - Should see colorful gradient background
2. **Sign Up** - Click "Start Free" → Create account
3. **Create Project** - Click "New Project"
4. **Generate Test Cases** - Enter requirements → Click "Generate"

---

## 🐛 Troubleshooting

### "Gemini API key not configured"
- Make sure you added the key to `.env.local`
- Restart dev server (Ctrl+C, then `npm run dev`)
- Check for typos in the key

### "Firebase initialization failed"
- Add all Firebase config values to `.env.local`
- Restart dev server
- Verify values match Firebase console

### White screen
- Check browser console (F12) for errors
- Hard refresh (Ctrl+Shift+R)
- Verify `.env.local` has correct values

---

## 📚 Full Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Complete setup walkthrough
- **[SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)** - Step-by-step checklist
- **[FINAL_SUMMARY.md](./FINAL_SUMMARY.md)** - Project overview

---

## 🔒 Security Reminder

✅ **Your `.env.local` is protected:**
- Already in `.gitignore`
- Won't be committed to Git
- Safe to store keys locally

❌ **Never:**
- Post keys in chat/forums
- Commit keys to Git
- Share keys in screenshots

---

## 🎉 You're Ready!

Once you've added your keys:
1. Restart dev server
2. Open http://localhost:3000
3. Start testing!

**Need help?** Check [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.
