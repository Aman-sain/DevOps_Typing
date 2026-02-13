# Installation Requirements

This is a Next.js (Node.js) project, not a Python project.
Therefore, we don't use requirements.txt - we use package.json instead.

## Prerequisites

1. **Node.js** (v18 or higher)
2. **npm** (comes with Node.js)

## Installation Steps

### Step 1: Install Node.js

**macOS:**
```bash
# Using Homebrew (recommended)
brew install node

# Or download from https://nodejs.org/
```

**Verify installation:**
```bash
node --version
npm --version
```

### Step 2: Install Project Dependencies

Navigate to the project directory and run:

```bash
cd /Users/amansain/Documents/Pproject
npm install
```

This will install all dependencies listed in `package.json`:
- next (Next.js framework)
- react & react-dom (React library)
- typescript (TypeScript compiler)
- tailwindcss (CSS framework)
- three (3D graphics library)
- lucide-react (Icon library)
- And all other dependencies

### Step 3: Run the Development Server

```bash
npm run dev
```

The application will be available at: http://localhost:3000

## Quick Start (One Command)

If Node.js is already installed:

```bash
cd /Users/amansain/Documents/Pproject && npm install && npm run dev
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## Dependencies Overview

### Production Dependencies
- **next**: ^14.2.0 - React framework
- **react**: ^18.3.1 - UI library
- **react-dom**: ^18.3.1 - React DOM renderer
- **three**: ^0.163.0 - 3D graphics (shader animation)
- **lucide-react**: ^0.363.0 - Icons
- **class-variance-authority**: ^0.7.0 - Component variants
- **clsx**: ^2.1.0 - Class name utility
- **tailwind-merge**: ^2.2.2 - Tailwind class merging

### Development Dependencies
- **typescript**: ^5.4.5
- **@types/node**: ^20.12.7
- **@types/react**: ^18.3.1
- **@types/react-dom**: ^18.3.0
- **@types/three**: ^0.163.0
- **tailwindcss**: ^3.4.3
- **autoprefixer**: ^10.4.19
- **postcss**: ^8.4.38
- **eslint**: ^8.57.0
- **eslint-config-next**: ^14.2.0

## Troubleshooting

### If npm install fails:
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install
```

### If port 3000 is in use:
```bash
# The dev server will suggest an alternative port
# Or specify a different port:
npm run dev -- -p 3001
```

### If you see TypeScript errors:
- These are expected before running `npm install`
- They will disappear once dependencies are installed

## Note

This project uses **npm** (Node Package Manager), not pip (Python).
The equivalent of Python's `requirements.txt` is `package.json` in Node.js projects.
