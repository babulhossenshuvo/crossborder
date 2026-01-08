# GitHub Deployment Setup Guide

This guide will help you deploy your JackPod ERP System to GitHub and GitHub Pages.

## 📋 Prerequisites

- Git installed on your computer
- GitHub account
- Project built successfully (`npm run build`)

## 🚀 Step-by-Step Deployment

### Step 1: Initialize Git Repository

If you haven't already initialized a git repository:

```bash
cd /Users/babulhossenshuvo/Desktop/web
git init
git branch -M main
```

### Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the **+** icon in the top right
3. Select **New repository**
4. Fill in the details:
   - **Repository name**: `jackpod-erp` (or your preferred name)
   - **Description**: "JackPod ERP System - A comprehensive dropshipping management platform"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **Create repository**

### Step 3: Connect Local Repository to GitHub

Copy the commands from GitHub (they'll look similar to this):

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Or if you prefer SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Step 4: Stage and Commit Your Code

```bash
# Add all files
git add .

# Commit with a message
git commit -m "Initial commit: JackPod ERP System"
```

### Step 5: Push to GitHub

```bash
# Push to main branch
git push -u origin main
```

### Step 6: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select **GitHub Actions**
5. The workflow is already configured in `.github/workflows/deploy.yml`

### Step 7: Configure Base URL (Important!)

Since you're deploying to GitHub Pages, you need to update the base URL:

1. Open `vite.config.ts`
2. Add the `base` property with your repository name:

```typescript
export default defineConfig({
  base: '/YOUR_REPO_NAME/', // Replace with your actual repo name
  plugins: [react()],
  // ... rest of config
})
```

3. Commit and push the change:

```bash
git add vite.config.ts
git commit -m "Configure base URL for GitHub Pages"
git push
```

### Step 8: Wait for Deployment

1. Go to the **Actions** tab in your GitHub repository
2. You'll see the deployment workflow running
3. Wait for it to complete (usually takes 2-5 minutes)
4. Once complete, your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
   ```

## 🔄 Updating Your Deployment

Every time you push to the `main` branch, GitHub Actions will automatically rebuild and redeploy your site.

```bash
# Make your changes
git add .
git commit -m "Your commit message"
git push
```

## 🛠️ Troubleshooting

### Issue: 404 Error on Deployed Site

**Solution**: Make sure you've configured the `base` URL in `vite.config.ts` correctly.

### Issue: Workflow Fails

**Solution**: 
1. Check the Actions tab for error details
2. Ensure all dependencies are in `package.json`
3. Verify the build works locally: `npm run build`

### Issue: Assets Not Loading

**Solution**: 
1. Check browser console for errors
2. Verify the `base` URL matches your repository name
3. Ensure all asset paths are relative

## 📝 Quick Reference Commands

```bash
# Check git status
git status

# View commit history
git log --oneline

# Create a new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Pull latest changes
git pull origin main

# View remote repositories
git remote -v
```

## 🎯 Alternative: Deploy to Custom Domain

If you want to use a custom domain:

1. Add a `CNAME` file to the `public` folder with your domain:
   ```
   yourdomain.com
   ```

2. Configure DNS settings with your domain provider:
   - Add a CNAME record pointing to `YOUR_USERNAME.github.io`

3. In GitHub repository settings → Pages:
   - Enter your custom domain
   - Enable "Enforce HTTPS"

## 📞 Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

---

**Happy Deploying! 🚀**
