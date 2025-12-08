# Changelog

All notable changes to QA Copilot will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2024-12-08

### Changed
- **🎉 Switched from OpenAI to Google Gemini AI (FREE!)**
  - Replaced OpenAI GPT-4 with Gemini 1.5 Pro & Flash
  - No credit card required
  - Generous free tier: 15 requests/min, 1M tokens/day
  - Same quality, faster responses
  - Huge context window (1M tokens vs 128K)

### Added
- **Comprehensive Setup Documentation**
  - Complete setup guide with step-by-step instructions
  - Quick setup guide (5 minutes)
  - API comparison documentation (Gemini vs OpenAI)
  - Troubleshooting section
  - Firebase setup walkthrough
  - Gemini API key instructions

- **Enhanced Landing Page**
  - Vibrant gradient background (blue → purple → pink)
  - Glass-morphism navigation bar
  - "Powered by GPT-4" badge (now Gemini)
  - Stats section with key metrics
  - "How It Works" section with 3 steps
  - Improved CTA sections
  - Dark footer with branding
  - Hover effects and animations

- **Developer Experience**
  - Console logging for debugging
  - Better error messages with API key hints
  - Improved JSON parsing with markdown cleanup
  - Fallback handling for missing API keys

### Technical
- Added `@google/generative-ai` package
- Created `src/lib/gemini.ts` for Gemini configuration
- Updated all AI service functions to use Gemini
- Updated environment variable examples
- Added comprehensive documentation in `docs/` folder

## [1.0.0] - 2024-12-08

### Added

#### Core Features
- **Authentication System**
  - Email/password authentication with Firebase
  - Google Sign-In OAuth integration
  - Protected routes for authenticated users
  - User session management

- **Project Management**
  - Create, read, update, and delete projects
  - Project list with statistics (test cases, bugs, last updated)
  - Project detail page with tabbed interface
  - Cascade deletion of project data

- **AI-Powered Test Case Generation**
  - Generate test cases from requirements using GPT-4.1
  - Optional URL and module inputs
  - Structured output with title, type, priority, steps, expected results
  - Expandable table view for test case details
  - Delete individual test cases

- **AI-Powered Bug Report Generation**
  - Generate professional bug reports from rough descriptions using GPT-4.1
  - Optional severity hint and environment selection
  - Structured output with reproduction steps, expected vs actual results
  - Bug detail page with full information
  - Status updates (Open, In Progress, Resolved, Closed)
  - Delete individual bug reports

- **Automation Script Generation**
  - Select multiple test cases for automation
  - Generate Playwright TypeScript scripts using GPT-4.1
  - Copy to clipboard functionality
  - Save scripts to database
  - View and manage saved scripts

- **Dashboard & Analytics**
  - Real-time statistics (projects, test cases, bugs)
  - Bug severity distribution pie chart
  - Test cases per project bar chart
  - Empty state with call-to-action

#### UI/UX Components
- Responsive design for mobile and desktop
- Toast notifications for user feedback
- Error boundary for graceful error handling
- Loading states and skeleton screens
- Empty state components
- Badge components for status indicators
- Modal dialogs
- Expandable tables
- Color-coded severity and status badges

#### Developer Experience
- TypeScript throughout the codebase
- Custom React hooks for data management
- Reusable UI component library
- Utility functions for common operations
- Constants file for configuration
- Comprehensive error handling
- ESLint and TypeScript strict mode

### Technical Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS v4
- **Backend**: Firebase (Auth + Firestore)
- **AI**: Google Gemini 1.5 Pro & Flash (FREE tier)
- **Build**: Vite
- **Testing**: Vitest, fast-check
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router v7

### Documentation
- Comprehensive README with setup instructions
- Requirements document (EARS format)
- Design document with architecture
- Implementation summary
- Contributing guidelines
- MIT License

### Security
- Firebase Authentication for user identity
- Firestore security rules defined
- Protected routes in React
- User-scoped data access
- Environment variable configuration

## [Unreleased]

### Planned Features
- Backend API layer for improved security
- Screenshot analysis using GPT-4 Vision
- Team collaboration features
- Test execution tracking
- Jira and GitHub integrations
- Custom templates
- Export functionality
- Dark mode
- Property-based tests
- Integration tests

---

## Version History

- **1.1.0** - Switched to FREE Google Gemini AI + Enhanced UI + Comprehensive docs
- **1.0.0** - Initial MVP release with core features
