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

## Acknowledgments

- Built with [Kiro IDE](https://kiro.ai)
- Powered by [OpenAI](https://openai.com)
- Infrastructure by [Firebase](https://firebase.google.com)
