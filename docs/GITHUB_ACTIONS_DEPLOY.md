# GitHub Actions Deployment Guide

## 🚀 Deploy to GitHub Pages with GitHub Actions

This guide will help you deploy your DevOps Typing Practice app to GitHub Pages using GitHub Actions for automatic deployment.

---

## 📋 Prerequisites

- ✅ Code pushed to GitHub
- ✅ GitHub repository created
- ✅ GitHub Actions enabled (default for public repos)

---

## 🎯 Step-by-Step Setup

### Step 1: Push Your Code to GitHub

If you haven't already, push your code:

```bash
cd /Users/amansain/Documents/Pproject

# Initialize git
git init
git add .
git commit -m "Initial commit: DevOps Typing Practice"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/DevOps_Typing.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

### Step 2: Enable GitHub Pages

1. **Go to your repository on GitHub**
   - Visit: `https://github.com/YOUR_USERNAME/DevOps_Typing`

2. **Navigate to Settings**
   - Click on **Settings** tab (top right)

3. **Go to Pages section**
   - In the left sidebar, click **Pages**

4. **Configure Source**
   - Under "Build and deployment"
   - Source: Select **GitHub Actions**
   
   ![GitHub Pages Settings](https://docs.github.com/assets/cb-47267/images/help/pages/publishing-source-drop-down.png)

5. **Save**
   - That's it! GitHub Actions is now configured

---

### Step 3: Verify Workflow File

The workflow file is already created at `.github/workflows/deploy.yml`

It will automatically:
- ✅ Run on every push to `main` branch
- ✅ Install dependencies
- ✅ Build the Next.js app
- ✅ Deploy to GitHub Pages

---

### Step 4: Trigger Deployment

The deployment will trigger automatically when you push to `main`:

```bash
# Make any change (or just push again)
git add .
git commit -m "Deploy to GitHub Pages"
git push
```

---

### Step 5: Monitor Deployment

1. **Go to Actions tab**
   - Visit: `https://github.com/YOUR_USERNAME/DevOps_Typing/actions`

2. **Watch the workflow**
   - You'll see "Deploy to GitHub Pages" running
   - Click on it to see detailed logs

3. **Wait for completion**
   - Build job: ~2-3 minutes
   - Deploy job: ~30 seconds
   - Total: ~3-4 minutes

4. **Check for success**
   - Green checkmark ✅ = Success!
   - Red X ❌ = Failed (check logs)

---

### Step 6: Access Your Live Site

Once deployed, your site will be live at:

```
https://YOUR_USERNAME.github.io/DevOps_Typing/
```

**Example:**
- If your username is `john-doe`
- Your site: `https://john-doe.github.io/DevOps_Typing/`

---

## 🔧 Configuration Options

### Option 1: Root Domain Deployment

If you want to deploy to `https://YOUR_USERNAME.github.io/` (without `/DevOps_Typing/`):

1. **Rename your repository to:** `YOUR_USERNAME.github.io`
2. **Update `next.config.js`:**
   ```javascript
   const nextConfig = {
       reactStrictMode: true,
       output: 'export',
       images: {
           unoptimized: true,
       },
       // Remove or comment out basePath
       // basePath: '/DevOps_Typing',
   }
   ```

### Option 2: Custom Domain

1. **Add a `CNAME` file** in the `public/` folder:
   ```
   yourdomain.com
   ```

2. **Configure DNS** at your domain registrar:
   ```
   Type: CNAME
   Name: www
   Value: YOUR_USERNAME.github.io
   ```

3. **Enable in GitHub Pages settings:**
   - Go to Settings → Pages
   - Add your custom domain
   - Enable "Enforce HTTPS"

---

## 🔄 Workflow Explanation

### What the workflow does:

```yaml
# Triggers
on:
  push:
    branches: [ main ]  # Runs on push to main
  pull_request:
    branches: [ main ]  # Runs on PRs to main

# Build Job
build:
  - Checkout code
  - Setup Node.js 20
  - Install dependencies (npm ci)
  - Build Next.js app (npm run build)
  - Upload build artifacts

# Deploy Job
deploy:
  - Takes build artifacts
  - Deploys to GitHub Pages
  - Updates live site
```

---

## 📊 Deployment Status Badge

Add this to your README.md to show deployment status:

```markdown
[![Deploy to GitHub Pages](https://github.com/YOUR_USERNAME/DevOps_Typing/actions/workflows/deploy.yml/badge.svg)](https://github.com/YOUR_USERNAME/DevOps_Typing/actions/workflows/deploy.yml)
```

---

## 🐛 Troubleshooting

### Issue 1: Workflow doesn't run

**Solution:**
```bash
# Make sure Actions are enabled
# Go to Settings → Actions → General
# Enable "Allow all actions and reusable workflows"
```

### Issue 2: Build fails

**Check logs:**
1. Go to Actions tab
2. Click on failed workflow
3. Click on "build" job
4. Check error messages

**Common fixes:**
```bash
# Update dependencies
npm install
npm run build  # Test locally first

# If successful, push
git add .
git commit -m "Fix build"
git push
```

### Issue 3: 404 on deployed site

**Solution:**
Update `next.config.js` with correct `basePath`:
```javascript
basePath: '/DevOps_Typing',  // Must match repo name
```

### Issue 4: Images not loading

**Solution:**
Make sure `images.unoptimized: true` is set in `next.config.js`

### Issue 5: Blank page after deployment

**Check:**
1. Browser console for errors
2. Verify basePath matches repository name
3. Check if all assets are in `out/` folder

---

## 🔐 Permissions

The workflow needs these permissions (already configured):

```yaml
permissions:
  contents: read      # Read repository
  pages: write        # Deploy to Pages
  id-token: write     # Verify deployment
```

---

## 🚀 Continuous Deployment

Now every time you push to `main`, your site will automatically:

1. ✅ Build
2. ✅ Test
3. ✅ Deploy
4. ✅ Go live

**Workflow:**
```bash
# Make changes
git add .
git commit -m "Add new feature"
git push

# Wait 3-4 minutes
# Your changes are live! 🎉
```

---

## 📈 Monitoring

### View Deployment History

1. Go to **Actions** tab
2. See all past deployments
3. Click any to see logs

### View Live Site

```
https://YOUR_USERNAME.github.io/DevOps_Typing/
```

### Check Build Time

- Typical build: 2-3 minutes
- Cached build: 1-2 minutes

---

## ✅ Success Checklist

After setup, verify:

- [ ] Code pushed to GitHub
- [ ] GitHub Pages enabled with "GitHub Actions" source
- [ ] Workflow file exists (`.github/workflows/deploy.yml`)
- [ ] First deployment successful (green checkmark)
- [ ] Site accessible at GitHub Pages URL
- [ ] All features working on live site
- [ ] Images loading correctly
- [ ] No console errors

---

## 🎯 Next Steps

1. **Share your site!**
   - Tweet: "Check out my DevOps Typing Practice app!"
   - LinkedIn: Add to projects
   - Portfolio: Add the link

2. **Add analytics** (optional)
   - Google Analytics
   - Plausible
   - Vercel Analytics

3. **Custom domain** (optional)
   - Buy a domain
   - Configure DNS
   - Add to GitHub Pages

4. **Keep improving!**
   - Add features
   - Fix bugs
   - Get feedback

---

## 📝 Quick Reference

### Deploy Commands
```bash
# Push to deploy
git add .
git commit -m "Update"
git push

# Force rebuild (if needed)
git commit --allow-empty -m "Trigger rebuild"
git push
```

### URLs
- **Repository:** `https://github.com/YOUR_USERNAME/DevOps_Typing`
- **Actions:** `https://github.com/YOUR_USERNAME/DevOps_Typing/actions`
- **Live Site:** `https://YOUR_USERNAME.github.io/DevOps_Typing/`

### Files
- **Workflow:** `.github/workflows/deploy.yml`
- **Config:** `next.config.js`
- **Output:** `out/` folder (generated)

---

## 🆘 Need Help?

- **GitHub Actions Docs:** https://docs.github.com/en/actions
- **GitHub Pages Docs:** https://docs.github.com/en/pages
- **Next.js Deployment:** https://nextjs.org/docs/deployment

---

## 🎉 Congratulations!

Your DevOps Typing Practice app is now:
- ✅ Automatically deployed with GitHub Actions
- ✅ Live on GitHub Pages
- ✅ Updated on every push
- ✅ Free to host!

**Live URL:** `https://YOUR_USERNAME.github.io/DevOps_Typing/`

**Happy Deploying! 🚀**
