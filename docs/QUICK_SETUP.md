# ⚡ Quick Setup (5 Minutes)

## Step 1: Get Gemini API Key (FREE) 🤖

1. Go to: **https://aistudio.google.com/app/apikey**
2. Click **"Create API key"**
3. Copy the key (starts with `AIza...`)

## Step 2: Setup Firebase 🔥

1. Go to: **https://console.firebase.google.com/**
2. Click **"Add project"** → Name it → Create
3. Click **"Authentication"** → Get started → Enable:
   - ✅ Email/Password
   - ✅ Google
4. Click **"Firestore Database"** → Create database → **Test mode** → Enable
5. Click **Web icon** (`</>`) → Register app → Copy config values

## Step 3: Configure Your App ⚙️

```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your values
```

Paste your Firebase config:
```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

Paste your Gemini key:
```env
VITE_GEMINI_API_KEY=AIza...
```

## Step 4: Run! 🚀

```bash
npm install
npm run dev
```

Open **http://localhost:3000** → Sign up → Create project → Generate test cases!

---

## 🆘 Need More Help?

See the **[Complete Setup Guide](../SETUP_GUIDE.md)** for detailed instructions with troubleshooting.

## 🎯 What You Get (FREE!)

- ✅ **Gemini API**: 15 requests/min, 1M tokens/day
- ✅ **Firebase Auth**: Unlimited users
- ✅ **Firestore**: 50K reads/day, 20K writes/day
- ✅ **No credit card required!**

Perfect for development and small teams! 🎉
