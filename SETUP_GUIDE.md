# QA Copilot Setup Guide

This guide will walk you through setting up Firebase and Google Gemini AI for your QA Copilot application.

## 📋 Prerequisites

- Node.js 18+ installed
- A Google account (for both Firebase and Gemini)
- Basic command line knowledge

---

## 🔥 Part 1: Firebase Setup (Authentication & Database)

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `qa-copilot` (or your preferred name)
4. Click **Continue**
5. **Disable Google Analytics** (optional, not needed for this app)
6. Click **Create project**
7. Wait for project creation, then click **Continue**

### Step 2: Enable Authentication

1. In the Firebase Console, click **"Authentication"** in the left sidebar
2. Click **"Get started"**
3. Click on **"Sign-in method"** tab
4. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle **Enable** to ON
   - Click **Save**
5. Enable **Google Sign-In**:
   - Click on "Google"
   - Toggle **Enable** to ON
   - Select a support email from dropdown
   - Click **Save**

### Step 3: Create Firestore Database

1. In the Firebase Console, click **"Firestore Database"** in the left sidebar
2. Click **"Create database"**
3. Select **"Start in test mode"** (for development)
   - Note: This allows read/write access for 30 days. You'll need to update security rules later.
4. Choose a location (select closest to your users)
5. Click **Enable**

### Step 4: Register Your Web App

1. In Firebase Console, go to **Project Overview** (home icon)
2. Click the **Web icon** (`</>`) to add a web app
3. Enter app nickname: `QA Copilot Web`
4. **Check** "Also set up Firebase Hosting" (optional)
5. Click **Register app**
6. You'll see your Firebase configuration. **Keep this page open!**

### Step 5: Copy Firebase Configuration

You'll see something like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "qa-copilot-xxxxx.firebaseapp.com",
  projectId: "qa-copilot-xxxxx",
  storageBucket: "qa-copilot-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

**Copy these values!** You'll need them in Step 6.

### Step 6: Configure Your App

1. In your project root, copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and fill in your Firebase values:
   ```env
   VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   VITE_FIREBASE_AUTH_DOMAIN=qa-copilot-xxxxx.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=qa-copilot-xxxxx
   VITE_FIREBASE_STORAGE_BUCKET=qa-copilot-xxxxx.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
   VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
   ```

---

## 🤖 Part 2: Google Gemini AI Setup (FREE!)

### Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Get API key"** or **"Create API key"**
4. Click **"Create API key in new project"** (or select existing project)
5. **Copy the API key** that appears (starts with `AIza...`)
   - ⚠️ **Important**: Save this key somewhere safe! You won't be able to see it again.

### Step 2: Add Gemini API Key to Your App

1. Open your `.env.local` file
2. Add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

### Step 3: Understand Gemini Free Tier Limits

✅ **Free tier includes:**
- 15 requests per minute
- 1 million tokens per day
- 1,500 requests per day
- No credit card required!

This is **more than enough** for development and small-scale usage.

---

## 🚀 Part 3: Run Your App

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000` (or `http://localhost:3001` if 3000 is in use).

### Step 3: Test the App

1. **Landing Page**: You should see the colorful landing page
2. **Sign Up**: Click "Start Free" → Create an account with email/password
3. **Create Project**: After login, create your first project
4. **Generate Test Cases**: 
   - Go to your project
   - Click "Test Cases" tab
   - Enter some requirements (e.g., "Login page with email and password")
   - Click "Generate Test Cases"
   - Wait 5-10 seconds for AI to generate test cases

---

## 🔒 Security Best Practices

### For Development

Your current setup is fine for development. The `.env.local` file is already in `.gitignore`.

### For Production

1. **Move API calls to backend**: Don't expose Gemini API key in frontend
2. **Update Firestore security rules**:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Users can only read/write their own data
       match /projects/{projectId} {
         allow read, write: if request.auth != null && 
                              request.auth.uid == resource.data.createdBy;
         
         match /{document=**} {
           allow read, write: if request.auth != null && 
                                get(/databases/$(database)/documents/projects/$(projectId)).data.createdBy == request.auth.uid;
         }
       }
     }
   }
   ```

3. **Enable Firebase App Check** to prevent abuse
4. **Set up rate limiting** for API calls

---

## 🐛 Troubleshooting

### "Firebase initialization failed"

- Check that all Firebase config values are correct in `.env.local`
- Make sure you copied the values exactly (no extra spaces)
- Restart the dev server after changing `.env.local`

### "Gemini API key not configured"

- Make sure `VITE_GEMINI_API_KEY` is in `.env.local`
- The key should start with `AIza`
- Restart the dev server after adding the key

### "Failed to generate test cases"

- Check browser console for detailed error
- Verify your Gemini API key is valid
- Check if you've exceeded free tier limits (15 requests/minute)
- Try again in a minute if you hit rate limits

### "Permission denied" in Firestore

- Make sure you started Firestore in "test mode"
- Check that you're logged in to the app
- Test mode expires after 30 days - update security rules

### Changes to .env.local not working

- **Restart the dev server** (Ctrl+C, then `npm run dev`)
- Vite only reads environment variables on startup

---

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

---

## ✅ Quick Checklist

- [ ] Firebase project created
- [ ] Authentication enabled (Email/Password + Google)
- [ ] Firestore database created (test mode)
- [ ] Web app registered in Firebase
- [ ] Firebase config copied to `.env.local`
- [ ] Gemini API key obtained
- [ ] Gemini API key added to `.env.local`
- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] Successfully created an account
- [ ] Successfully generated test cases

---

## 🎉 You're All Set!

If you've completed all the steps above, your QA Copilot app should be fully functional with:
- ✅ User authentication (email + Google)
- ✅ Project management
- ✅ AI-powered test case generation
- ✅ AI-powered bug report generation
- ✅ AI-powered automation script generation
- ✅ Real-time dashboard analytics

Happy testing! 🚀
