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
