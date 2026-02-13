# 🚀 DevOps Typing Practice

> Master DevOps commands through interactive typing practice with gamification!

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

![DevOps Typing Practice](https://img.shields.io/badge/Commands-162-orange)
![Tools](https://img.shields.io/badge/Tools-31-purple)
![Achievements](https://img.shields.io/badge/Achievements-20-yellow)

---

## ✨ Features

### 🎯 Core Features
- **162 DevOps Commands** across 31 popular tools
- **Real-time Typing Engine** with character-by-character feedback
- **Multi-tool Selection** - Practice specific tool combinations
- **Difficulty Levels** - Easy, Medium, Hard
- **Auto-Advance Mode** - Seamless practice flow
- **Command Examples** - Learn proper usage

### 🎮 Gamification
- **🔥 Streak Counter** - Track consecutive successes
- **🏆 20 Achievements** - Unlock badges and milestones
- **📊 Stats Tracking** - WPM, accuracy, total commands
- **💾 Progress Persistence** - Never lose your progress
- **🎉 Celebration Effects** - Visual rewards for achievements
- **📈 Personal Records** - Beat your best scores

### 🛠️ Supported Tools

**Container & Orchestration:**
Kubernetes, Docker, Helm, Podman, Istio, Linkerd

**Cloud Providers:**
AWS CLI, Azure CLI, Google Cloud CLI

**Infrastructure as Code:**
Terraform, Pulumi, Ansible, Kustomize

**CI/CD:**
Jenkins, GitHub CLI, GitLab CLI, ArgoCD

**Version Control:**
Git

**Monitoring & Observability:**
Prometheus, Grafana

**Security & Secrets:**
Vault, Consul

**Databases:**
PostgreSQL, MongoDB, Redis

**System Administration:**
Linux, systemctl, Nginx

**And more!**

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/devops-typing-practice.git
cd devops-typing-practice

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🐳 Docker Deployment

### Using Docker

```bash
# Build image
docker build -t devops-typing-practice .

# Run container
docker run -p 3000:3000 devops-typing-practice
```

### Using Docker Compose

```bash
# Build and run
docker-compose up --build

# Run in background
docker-compose up -d

# Stop
docker-compose down
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📦 Deployment Options

### 1. Vercel (Recommended - Easiest)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/devops-typing-practice)

Or using CLI:
```bash
npm i -g vercel
vercel
```

### 2. Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR_USERNAME/devops-typing-practice)

### 3. GitHub Pages

```bash
# Build static export
npm run build
npx gh-pages -d out
```

### 4. Self-Hosted with Docker

```bash
docker pull YOUR_USERNAME/devops-typing-practice
docker run -d -p 3000:3000 YOUR_USERNAME/devops-typing-practice
```

**See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.**

---

## 🎮 How to Use

### Basic Usage

1. **Select Tools** - Choose one or multiple tools to practice
2. **Choose Difficulty** - Easy, Medium, or Hard
3. **Start Typing** - Type the command exactly as shown
4. **Track Progress** - Watch your stats grow!

### Keyboard Shortcuts

- **Cmd/Ctrl + N** - New command
- **Cmd/Ctrl + R** - Reset current command

### Tips for Best Results

- ✅ Enable **Auto-Advance** for continuous practice
- ✅ Start with **Easy** difficulty to build confidence
- ✅ Practice **one tool** at a time initially
- ✅ Aim for **100% accuracy** before speed
- ✅ Build your **streak** for achievements

---

## 🏆 Achievements

Unlock 20 achievements across 5 categories:

### 🔥 Streak Achievements
- Getting Started (5 streak)
- On Fire (10 streak)
- Unstoppable (25 streak)
- Legend (50 streak)
- DevOps Master (100 streak)

### 📊 Total Commands
- First Steps (10 total)
- Dedicated (50 total)
- Committed (100 total)
- Expert (500 total)
- DevOps Guru (1000 total)

### ⚡ Speed
- Speed Demon (60 WPM)
- Lightning Fast (80 WPM)
- Supersonic (100 WPM)

### 🎯 Accuracy
- Precise (95%)
- Perfectionist (98%)
- Flawless (100%)

### 🛠️ Tool Mastery
- Versatile (5 tools)
- Multi-talented (10 tools)
- Jack of All Trades (20 tools)
- Complete Mastery (31 tools)

---

## 🏗️ Project Structure

```
devops-typing-practice/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Main page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── typing-practice.tsx  # Main typing component
│   ├── stats-display.tsx    # Stats display
│   ├── tool-selector.tsx    # Tool selection
│   ├── stats-overlay.tsx    # Gamification stats
│   ├── achievement-popup.tsx # Achievement celebrations
│   └── ui/                  # UI components
├── lib/                     # Utilities and logic
│   ├── devops-commands.ts   # Command database
│   ├── typing-engine.ts     # Typing logic
│   └── gamification.ts      # Achievement system
├── public/                  # Static assets
├── Dockerfile              # Docker configuration
├── docker-compose.yml      # Docker Compose config
└── .github/workflows/      # CI/CD pipelines
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Docker, Vercel, Netlify
- **CI/CD:** GitHub Actions

---

## 📊 Stats & Analytics

All stats are stored locally in your browser:

- Total commands completed
- Current & best streak
- Best WPM & accuracy
- Tools practiced
- Unlocked achievements
- Daily progress

**No server required! All data stays on your device.**

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Adding New Commands

Edit `lib/devops-commands.ts`:

```typescript
{
  id: 'tool-1',
  command: 'your command here',
  tool: 'Tool Name',
  category: 'Category',
  difficulty: 'easy',
  description: 'What it does',
  example: 'Example usage'
}
```

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Inspired by typing practice tools like TypeRacer
- Built with ❤️ for the DevOps community
- Thanks to all contributors!

---

## 📞 Contact & Support

- **Issues:** [GitHub Issues](https://github.com/YOUR_USERNAME/devops-typing-practice/issues)
- **Discussions:** [GitHub Discussions](https://github.com/YOUR_USERNAME/devops-typing-practice/discussions)
- **Twitter:** [@YourHandle](https://twitter.com/YourHandle)

---

## 🗺️ Roadmap

- [ ] Sound effects
- [ ] Daily challenges
- [ ] Global leaderboard
- [ ] More tools and commands
- [ ] Mobile app
- [ ] Multiplayer mode
- [ ] Custom command sets
- [ ] Export/import progress

---

## ⭐ Star History

If you find this project useful, please consider giving it a star!

[![Star History Chart](https://api.star-history.com/svg?repos=YOUR_USERNAME/devops-typing-practice&type=Date)](https://star-history.com/#YOUR_USERNAME/devops-typing-practice&Date)

---

## 📸 Screenshots

### Main Interface
![Main Interface](screenshots/main.png)

### Achievement Unlocked
![Achievement](screenshots/achievement.png)

### Stats Overlay
![Stats](screenshots/stats.png)

---

**Made with ❤️ for DevOps Engineers**

**Happy Typing! 🚀**
