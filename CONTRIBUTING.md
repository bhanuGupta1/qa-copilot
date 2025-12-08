# Contributing to QA Copilot

Thank you for your interest in contributing to QA Copilot! This document provides guidelines and instructions for contributing.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Firebase account
- OpenAI API key
- Git

### Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/qa-copilot.git
   cd qa-copilot
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## 📝 Development Workflow

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions or updates

Example: `feature/add-test-execution-tracking`

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Test additions or updates
- `chore:` - Build process or auxiliary tool changes

Example: `feat: add screenshot analysis for bug reports`

### Code Style

- Use TypeScript for all new code
- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Testing

- Write tests for new features
- Ensure all tests pass before submitting PR:
  ```bash
  npm test
  ```

- Check for TypeScript errors:
  ```bash
  npm run build
  ```

- Run linter:
  ```bash
  npm run lint
  ```

## 🔧 Project Structure

```
qa-copilot/
├── src/
│   ├── components/     # React components
│   │   ├── ui/        # Reusable UI components
│   │   ├── layout/    # Layout components
│   │   └── ...        # Feature-specific components
│   ├── contexts/      # React contexts
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utilities and services
│   ├── pages/         # Page components
│   ├── styles/        # Global styles
│   └── types/         # TypeScript type definitions
├── public/            # Static assets
└── ...
```

## 🎯 Areas for Contribution

### High Priority

- [ ] Backend API layer for security
- [ ] Screenshot analysis (GPT-4 Vision)
- [ ] Team collaboration features
- [ ] Test execution tracking
- [ ] Integration tests

### Medium Priority

- [ ] Jira integration
- [ ] GitHub integration
- [ ] Custom templates
- [ ] Export functionality
- [ ] Dark mode

### Low Priority

- [ ] Mobile app
- [ ] Browser extension
- [ ] CLI tool
- [ ] API documentation generator

## 📋 Pull Request Process

1. **Create a feature branch** from `main`
2. **Make your changes** following the guidelines above
3. **Test thoroughly** - ensure all tests pass
4. **Update documentation** if needed
5. **Commit your changes** with clear commit messages
6. **Push to your fork**
7. **Create a Pull Request** with:
   - Clear title and description
   - Link to related issues
   - Screenshots (if UI changes)
   - Test results

### PR Review Process

- Maintainers will review your PR
- Address any requested changes
- Once approved, your PR will be merged

