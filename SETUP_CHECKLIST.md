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

### Start Development Server
- [ ] Ran `npm run dev`
- [ ] Server started without errors
- [ ] Opened http://localhost:3000 (or 3001)
- [ ] Landing page loads with gradient background

## 🧪 Testing

### Landing Page
- [ ] Gradient background visible (blue → purple → pink)
- [ ] "QA Copilot" logo in navigation
- [ ] "Sign In" button in top right
- [ ] "AI-Powered QA Testing Tool" heading visible
- [ ] "Start Free" button visible
- [ ] Three feature cards visible
- [ ] "How It Works" section visible
- [ ] Footer visible

### Authentication
- [ ] Clicked "Start Free" or "Sign In"
- [ ] Redirected to /auth page
- [ ] Email/password form visible
- [ ] "Sign in with Google" button visible
- [ ] Created account with email/password
- [ ] Successfully logged in
- [ ] Redirected to /app/dashboard

### Dashboard
- [ ] Dashboard page loads
- [ ] Sidebar visible with navigation
- [ ] Top bar with user info
- [ ] Stats cards visible (0 projects, 0 test cases, 0 bugs)
- [ ] Empty state message visible
- [ ] "Create Your First Project" button visible

### Create Project
- [ ] Clicked "Create Your First Project" or "Projects" in sidebar
- [ ] Clicked "New Project" button
- [ ] Modal opened
- [ ] Filled in project name
- [ ] Filled in description
- [ ] Clicked "Create"
- [ ] Project created successfully
- [ ] Toast notification appeared
- [ ] Redirected to project detail page

### Test Case Generation
- [ ] On project detail page
- [ ] "Test Cases" tab active
- [ ] Input form visible
- [ ] Entered requirements (e.g., "Login page with email and password")
- [ ] Clicked "Generate Test Cases"
- [ ] Loading state appeared
- [ ] Test cases generated (5-10 seconds)
- [ ] Test cases displayed in table
- [ ] Can expand test case to see details
- [ ] Steps, expected result, test data visible

### Bug Report Generation
- [ ] Clicked "Bugs" tab
- [ ] Input form visible
- [ ] Entered bug description (e.g., "Login button doesn't work on mobile")
- [ ] Selected severity (optional)
- [ ] Selected environment (optional)
- [ ] Clicked "Generate Bug Report"
- [ ] Loading state appeared
- [ ] Bug report generated
- [ ] Bug displayed in table with severity badge
- [ ] Clicked bug to view details
- [ ] Bug detail page shows all information
- [ ] Can update status

### Automation Script Generation
- [ ] Clicked "Automation" tab
- [ ] Test cases list visible with checkboxes
- [ ] Selected one or more test cases
- [ ] Clicked "Generate Playwright Script"
- [ ] Loading state appeared
- [ ] Script generated
- [ ] Code displayed in code block
- [ ] "Copy to Clipboard" button works
- [ ] Can save script

### Logout
- [ ] Clicked user avatar in top bar
- [ ] Clicked "Logout"
- [ ] Successfully logged out
- [ ] Redirected to landing page

## 🔍 Browser Console Check

Open browser DevTools (F12) and check console:
- [ ] No red errors
- [ ] See "🚀 QA Copilot is starting..."
- [ ] See "✅ Root element found, mounting React app..."
- [ ] See "✅ React app mounted successfully!"
- [ ] See "📄 LandingPage is rendering" (on landing page)

## 🐛 Common Issues

### White Screen
- [ ] Hard refresh (Ctrl+Shift+R)
- [ ] Check browser console for errors
- [ ] Verify .env.local has correct values
- [ ] Restart dev server

### "Gemini API key not configured"
- [ ] Check VITE_GEMINI_API_KEY in .env.local
- [ ] Key should start with "AIza"
- [ ] No extra spaces or quotes
- [ ] Restart dev server

### "Firebase initialization failed"
- [ ] Check all Firebase values in .env.local
- [ ] Values should match Firebase console exactly
- [ ] No extra spaces or quotes
- [ ] Restart dev server

### "Failed to generate test cases"
- [ ] Check browser console for detailed error
- [ ] Verify Gemini API key is valid
- [ ] Check if rate limit exceeded (15/min)
- [ ] Wait 1 minute and try again

## ✅ Success Criteria

You're all set when:
- [ ] Landing page loads with vibrant gradient
- [ ] Can sign up and log in
- [ ] Can create projects
- [ ] Can generate test cases with AI
- [ ] Can generate bug reports with AI
- [ ] Can generate automation scripts with AI
- [ ] Dashboard shows real-time stats
- [ ] No console errors

## 🎉 Next Steps

Once everything is working:
- [ ] Read [FINAL_SUMMARY.md](./FINAL_SUMMARY.md) for overview
- [ ] Explore all features
- [ ] Customize for your needs
- [ ] Deploy to production (Vercel/Netlify)
- [ ] Add to portfolio
- [ ] Share with team

## 📚 Documentation

- **Setup Issues**: [SETUP_GUIDE.md](./SETUP_GUIDE.md#-troubleshooting)
- **Quick Start**: [docs/QUICK_SETUP.md](./docs/QUICK_SETUP.md)
- **API Info**: [docs/API_COMPARISON.md](./docs/API_COMPARISON.md)
- **Contributing**: [CONTRIBUTING.md](./CONTRIBUTING.md)

---

**Need help?** Check the troubleshooting section in SETUP_GUIDE.md!
