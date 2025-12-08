# ✅ QA Copilot Setup Checklist

Use this checklist to ensure everything is configured correctly.

## 📋 Pre-Setup

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Git installed (`git --version`)
- [ ] Google account ready
- [ ] Code editor ready (VS Code recommended)

## 🔥 Firebase Setup

### Create Project
- [ ] Opened https://console.firebase.google.com/
- [ ] Clicked "Add project" or "Create a project"
- [ ] Named project (e.g., "qa-copilot")
- [ ] Disabled Google Analytics (optional)
- [ ] Project created successfully

### Enable Authentication
- [ ] Clicked "Authentication" in sidebar
- [ ] Clicked "Get started"
- [ ] Enabled "Email/Password" sign-in method
- [ ] Enabled "Google" sign-in method
- [ ] Selected support email for Google sign-in

### Create Firestore Database
- [ ] Clicked "Firestore Database" in sidebar
- [ ] Clicked "Create database"
- [ ] Selected "Start in test mode"
- [ ] Chose location (closest to users)
- [ ] Database created successfully

### Register Web App
- [ ] Went to Project Overview (home icon)
- [ ] Clicked Web icon (`</>`)
- [ ] Named app (e.g., "QA Copilot Web")
- [ ] Registered app
- [ ] Copied all config values:
  - [ ] apiKey
  - [ ] authDomain
  - [ ] projectId
  - [ ] storageBucket
  - [ ] messagingSenderId
  - [ ] appId

## 🤖 Gemini API Setup

- [ ] Opened https://aistudio.google.com/app/apikey
- [ ] Signed in with Google account
- [ ] Clicked "Create API key"
- [ ] Selected or created project
- [ ] Copied API key (starts with `AIza...`)
- [ ] Saved key somewhere safe

## 💻 Local Setup

### Clone & Install
- [ ] Cloned repository
- [ ] Navigated to project folder (`cd qa-copilot`)
- [ ] Ran `npm install`
- [ ] All dependencies installed successfully

### Environment Configuration
- [ ] Copied `.env.example` to `.env.local`
- [ ] Opened `.env.local` in editor
- [ ] Pasted Firebase config values:
  - [ ] VITE_FIREBASE_API_KEY
  - [ ] VITE_FIREBASE_AUTH_DOMAIN
  - [ ] VITE_FIREBASE_PROJECT_ID
  - [ ] VITE_FIREBASE_STORAGE_BUCKET
  - [ ] VITE_FIREBASE_MESSAGING_SENDER_ID
  - [ ] VITE_FIREBASE_APP_ID
- [ ] Pasted Gemini API key:
  - [ ] VITE_GEMINI_API_KEY
- [ ] Saved `.env.local` file
- [ ] Verified no extra spaces or quotes
