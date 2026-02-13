# Quick Setup Instructions

## Prerequisites
You need to install Node.js first to run this application.

### Install Node.js
1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

## Installation Steps

1. **Navigate to project directory:**
   ```bash
   cd /Users/amansain/Documents/Pproject
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install all required packages including:
   - Next.js, React, TypeScript
   - Tailwind CSS
   - Three.js (for shader animation)
   - Lucide React (for icons)

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Go to [http://localhost:3000](http://localhost:3000)
   - The app will automatically reload when you make changes

## Build for Production (Optional)

```bash
npm run build
npm start
```

## Troubleshooting

### If you see TypeScript errors in your IDE:
- These are expected before running `npm install`
- They will disappear once dependencies are installed

### If port 3000 is already in use:
- The terminal will suggest an alternative port
- Or you can stop the process using port 3000

### If you encounter permission errors:
- Try running with `sudo` (macOS/Linux)
- Or run terminal as administrator (Windows)

## What to Expect

Once running, you'll see:
- A stunning shader animation background
- DevOps commands to type
- Real-time WPM and accuracy tracking
- Filters for different tools and difficulty levels
- Keyboard shortcuts (Ctrl+R to reset, Ctrl+N for new command)

Enjoy practicing your DevOps typing skills! 🚀
