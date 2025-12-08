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
