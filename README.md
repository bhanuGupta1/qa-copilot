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

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Backend**: Firebase (Auth + Firestore)
- **AI**: OpenAI GPT-4.1 & GPT-4o-mini
- **Build Tool**: Vite
- **Testing**: Vitest, fast-check (Property-Based Testing)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Firebase project
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/bhanuGupta1/qa-copilot.git
cd qa-copilot
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Firebase and OpenAI credentials.

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:ui` - Run tests with UI
AI-powered QA testing tool - Generate test cases, bug reports, and automation scripts
