# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Option 1: Local Development (Fastest)

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/devops-typing-practice.git
cd devops-typing-practice

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open browser
# Visit http://localhost:3000
```

**That's it! Start typing! 🎉**

---

### Option 2: Docker (Recommended for Production)

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/devops-typing-practice.git
cd devops-typing-practice

# 2. Build and run with Docker Compose
docker-compose up --build

# 3. Open browser
# Visit http://localhost:3000
```

---

### Option 3: Deploy to Vercel (1-Click)

1. Click: [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)
2. Import your GitHub repository
3. Click "Deploy"
4. Done! Your app is live! 🚀

---

## 📝 First Steps

### 1. Choose Your Tools
Click the tool dropdown and select one or more tools:
- Start with **Kubernetes** or **Docker** for beginners
- Or select **All Tools** for variety

### 2. Select Difficulty
- **Easy** - Simple, common commands
- **Medium** - More complex commands
- **Hard** - Advanced, multi-flag commands

### 3. Start Typing!
- Type the command exactly as shown
- Green = correct, Red = incorrect
- Complete the command to see your stats

### 4. Track Your Progress
Watch the top-right corner for:
- 🔥 Current streak
- 🏆 Total commands
- ⚡ Best WPM
- 🎯 Best accuracy

### 5. Unlock Achievements
Complete commands to unlock 20 different achievements!

---

## ⌨️ Keyboard Shortcuts

- **Cmd/Ctrl + N** - Get new command
- **Cmd/Ctrl + R** - Reset current command

---

## 💡 Pro Tips

1. **Enable Auto-Advance** - Click the "Auto-Advance OFF" button for continuous practice
2. **Start Slow** - Focus on accuracy first, speed will come
3. **Build Streaks** - Try to complete commands without mistakes
4. **Practice Daily** - Even 5 minutes a day builds muscle memory
5. **Mix Tools** - Select multiple tools to learn various commands

---

## 🎯 Your First Goal

**Complete 5 commands in a row** to unlock your first achievement: 🔥 Getting Started!

---

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
# Use a different port
PORT=3001 npm run dev
```

### Docker not working?
```bash
# Make sure Docker is running
docker --version

# Restart Docker Desktop
```

### Build errors?
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

---

## 📚 Learn More

- [Full Documentation](README.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Gamification Features](GAMIFICATION.md)

---

**Happy Typing! 🚀**
