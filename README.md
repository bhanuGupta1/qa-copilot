# QA Copilot

AI-powered QA testing tool - Generate test cases, bug reports, and automation scripts with the power of OpenAI.

## Features

- 🤖 **AI-Powered Test Case Generation** - Transform requirements into comprehensive test cases
- 🐛 **Smart Bug Report Generation** - Convert rough descriptions into professional bug reports
- ⚡ **Automation Script Generation** - Generate Playwright automation scripts from test cases
- 📊 **Project Management** - Organize your testing efforts with projects
- 🔐 **Secure Authentication** - Firebase Auth with email/password and Google Sign-In
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4
- **Backend**: Firebase (Auth + Firestore)
- **AI**: Google Gemini (FREE tier - 15 req/min, 1M tokens/day)
- **Build Tool**: Vite
- **Testing**: Vitest, fast-check (Property-Based Testing)

## Getting Started

### Quick Start

1. **Clone the repository:**
```bash
git clone https://github.com/bhanuGupta1/qa-copilot.git
cd qa-copilot
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up Firebase & Gemini:**

📖 **[Read the Complete Setup Guide](./SETUP_GUIDE.md)** - Step-by-step instructions with screenshots

**Quick version:**
- Create Firebase project at [console.firebase.google.com](https://console.firebase.google.com/)
- Enable Authentication (Email + Google)
- Create Firestore database (test mode)
- Get FREE Gemini API key at [aistudio.google.com/apikey](https://aistudio.google.com/app/apikey)

4. **Configure environment variables:**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:
```env
# Firebase (from Firebase Console)
VITE_FIREBASE_API_KEY=your_key_here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef

# Gemini AI (FREE from Google AI Studio)
VITE_GEMINI_API_KEY=your_gemini_key_here
```

5. **Start the development server:**
```bash
npm run dev
```

6. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

### Need Help?

- 📖 **[Complete Setup Guide](./SETUP_GUIDE.md)** - Detailed walkthrough
- 🐛 **[Troubleshooting](./SETUP_GUIDE.md#-troubleshooting)** - Common issues & solutions

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:ui` - Run tests with UI

## Project Structure

```
qa-copilot/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── layout/      # Layout components (Sidebar, TopBar, AppShell)
│   │   ├── projects/    # Project-related components
│   │   ├── testcases/   # Test case components
│   │   └── ui/          # Base UI components (Button, Input, etc.)
│   ├── contexts/        # React contexts (Auth)
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utilities and services
│   │   ├── firebase.ts  # Firebase configuration
│   │   ├── firestore.ts # Firestore operations
│   │   ├── openai.ts    # OpenAI configuration
│   │   └── openaiService.ts # AI generation functions
│   ├── pages/           # Page components
│   ├── styles/          # Global styles
│   ├── types/           # TypeScript type definitions
│   └── App.tsx          # Main app component
├── .kiro/               # Kiro IDE specs (requirements, design, tasks)
└── public/              # Static assets
```

## Features in Detail

### Test Case Generation
- Paste requirements or user stories
- Optionally provide URL and module name
- AI generates structured test cases with:
  - Title, type, priority
  - Step-by-step instructions
  - Expected results
  - Test data

### Bug Report Generation
- Describe bugs in plain language
- AI creates professional bug reports with:
  - Clear title and description
  - Steps to reproduce
  - Expected vs actual results
  - Severity classification
  - Environment details

### Automation Scripts
- Select test cases to automate
- Generate Playwright TypeScript code
- Copy to clipboard for immediate use

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC License - see LICENSE file for details

## Why Gemini Instead of OpenAI?

✅ **FREE tier** - No credit card required
✅ **Generous limits** - 15 requests/min, 1M tokens/day
✅ **High quality** - Gemini 1.5 Pro & Flash models
✅ **Easy setup** - Get API key in 30 seconds

OpenAI requires paid credits, making Gemini perfect for development and small-scale usage!

## Acknowledgments

- Built with [Kiro IDE](https://kiro.ai)
- Powered by [Google Gemini AI](https://ai.google.dev/)
- Infrastructure by [Firebase](https://firebase.google.com)
