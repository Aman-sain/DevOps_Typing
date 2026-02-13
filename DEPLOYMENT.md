# GitHub Deployment Guide

## 📋 Prerequisites

- Git installed on your machine
- GitHub account
- Docker installed (for local testing)
- Node.js 20+ (for local development)

---

## 🚀 Step 1: Initialize Git Repository

```bash
# Navigate to your project directory
cd /Users/amansain/Documents/Pproject

# Initialize git repository (if not already done)
git init

# Check current status
git status
```

---

## 📝 Step 2: Create GitHub Repository

### Option A: Using GitHub Website

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Fill in details:
   - **Repository name**: `devops-typing-practice`
   - **Description**: `Interactive DevOps command typing practice with gamification`
   - **Visibility**: Public (or Private)
   - **DO NOT** initialize with README (we already have one)
5. Click **"Create repository"**

### Option B: Using GitHub CLI

```bash
# Install GitHub CLI if not already installed
brew install gh

# Login to GitHub
gh auth login

# Create repository
gh repo create devops-typing-practice --public --source=. --remote=origin
```

---

## 📤 Step 3: Push Code to GitHub

```bash
# Add all files to git
git add .

# Commit with a message
git commit -m "Initial commit: DevOps Typing Practice with gamification"

# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/devops-typing-practice.git

# Push to GitHub
git push -u origin main
```

**Note:** If you get an error about `master` vs `main`, use:
```bash
git branch -M main
git push -u origin main
```

---

## 🐳 Step 4: Test Docker Build Locally

Before deploying, test the Docker build:

```bash
# Build Docker image
docker build -t devops-typing-practice .

# Run container
docker run -p 3000:3000 devops-typing-practice

# Or use docker-compose
docker-compose up --build
```

Visit `http://localhost:3000` to test.

---

## 🌐 Step 5: Deploy to GitHub Pages (Static Export)

### Option 1: GitHub Pages with Static Export

**Update `next.config.js`:**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    output: 'export', // For static export
    basePath: '/devops-typing-practice', // Your repo name
    images: {
        unoptimized: true,
    },
}

module.exports = nextConfig
```

**Deploy:**
```bash
# Build static export
npm run build

# Push to gh-pages branch
npx gh-pages -d out
```

**Enable GitHub Pages:**
1. Go to repository **Settings**
2. Navigate to **Pages**
3. Source: **gh-pages** branch
4. Click **Save**

Your app will be live at: `https://YOUR_USERNAME.github.io/devops-typing-practice/`

---

## ☁️ Step 6: Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js apps:

### Using Vercel CLI:

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Using Vercel Website:

1. Go to [vercel.com](https://vercel.com)
2. Click **"Import Project"**
3. Import from GitHub
4. Select your repository
5. Click **"Deploy"**

Done! Your app will be live at: `https://devops-typing-practice.vercel.app`

---

## 🚢 Step 7: Deploy to Netlify

### Using Netlify CLI:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

### Using Netlify Website:

1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect to GitHub
4. Select your repository
5. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Click **"Deploy"**

---

## 🐋 Step 8: Deploy with Docker (Self-Hosted)

### Using Docker Hub:

```bash
# Login to Docker Hub
docker login

# Build and tag image
docker build -t YOUR_DOCKERHUB_USERNAME/devops-typing-practice:latest .

# Push to Docker Hub
docker push YOUR_DOCKERHUB_USERNAME/devops-typing-practice:latest

# On your server, pull and run
docker pull YOUR_DOCKERHUB_USERNAME/devops-typing-practice:latest
docker run -d -p 3000:3000 YOUR_DOCKERHUB_USERNAME/devops-typing-practice:latest
```

### Using GitHub Container Registry:

```bash
# Login to GitHub Container Registry
echo $GITHUB_TOKEN | docker login ghcr.io -u YOUR_USERNAME --password-stdin

# Build and tag
docker build -t ghcr.io/YOUR_USERNAME/devops-typing-practice:latest .

# Push
docker push ghcr.io/YOUR_USERNAME/devops-typing-practice:latest
```

---

## 🔄 Step 9: Set Up Continuous Deployment

The included GitHub Actions workflow (`.github/workflows/deploy.yml`) will:
- Build on every push to `main`
- Run tests
- Build Docker image
- Deploy automatically

**To enable:**
1. Push the `.github/workflows/deploy.yml` file
2. Go to repository **Settings** → **Actions**
3. Enable Actions
4. Push to `main` branch to trigger

---

## 🔧 Step 10: Environment Variables (If Needed)

If you add environment variables later:

### For Vercel:
```bash
vercel env add VARIABLE_NAME
```

### For Netlify:
1. Go to **Site settings** → **Environment variables**
2. Add your variables

### For Docker:
```bash
docker run -p 3000:3000 -e VARIABLE_NAME=value devops-typing-practice
```

---

## 📊 Step 11: Monitor Your Deployment

### GitHub:
- Check **Actions** tab for build status
- Check **Deployments** for deployment history

### Vercel:
- Dashboard shows all deployments
- Automatic preview deployments for PRs

### Netlify:
- Dashboard shows build logs
- Deploy previews for branches

---

## 🔒 Step 12: Custom Domain (Optional)

### For Vercel:
1. Go to project **Settings** → **Domains**
2. Add your domain
3. Configure DNS records

### For Netlify:
1. Go to **Domain settings**
2. Add custom domain
3. Configure DNS

### For GitHub Pages:
1. Add `CNAME` file with your domain
2. Configure DNS to point to GitHub Pages

---

## 🐛 Troubleshooting

### Build Fails:
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Docker Build Fails:
```bash
# Check Docker is running
docker --version

# Clear Docker cache
docker system prune -a
```

### Git Push Fails:
```bash
# Check remote
git remote -v

# Re-add remote
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/devops-typing-practice.git
```

---

## 📝 Quick Reference Commands

```bash
# Git commands
git add .
git commit -m "Your message"
git push

# Docker commands
docker build -t devops-typing-practice .
docker run -p 3000:3000 devops-typing-practice
docker-compose up

# Deployment commands
vercel --prod          # Deploy to Vercel
netlify deploy --prod  # Deploy to Netlify
npm run build          # Build for production
```

---

## 🎯 Recommended Deployment Options

1. **Easiest**: Vercel (1-click deploy, free tier, automatic CI/CD)
2. **Alternative**: Netlify (similar to Vercel, great free tier)
3. **Free Static**: GitHub Pages (free, but requires static export)
4. **Self-Hosted**: Docker on your own server (full control)

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Docker build tested locally
- [ ] Deployment platform chosen
- [ ] App deployed and accessible
- [ ] Custom domain configured (optional)
- [ ] CI/CD pipeline set up
- [ ] Environment variables configured (if needed)
- [ ] Analytics added (optional)
- [ ] SEO optimized
- [ ] Performance tested

---

## 🌟 Post-Deployment

After deployment:
1. Test all features
2. Check mobile responsiveness
3. Test on different browsers
4. Share with users!
5. Monitor analytics
6. Gather feedback
7. Iterate and improve

---

## 📚 Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Docker Documentation](https://docs.docker.com)
- [GitHub Pages Guide](https://pages.github.com)

---

## 🆘 Need Help?

- Check the [Next.js Discord](https://discord.gg/nextjs)
- Open an issue on GitHub
- Check deployment platform documentation
- Review build logs for errors

---

**Happy Deploying! 🚀**
