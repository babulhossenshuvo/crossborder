# 🚀 Quick Reference Card

## Current Status
✅ **Development Server**: Running on http://localhost:5174/
✅ **Production Build**: Optimized and ready
✅ **Git Repository**: Initialized and committed
✅ **GitHub Actions**: Configured for auto-deployment

---

## 📦 Deploy to GitHub - Quick Steps

### 1️⃣ Create GitHub Repo
```
https://github.com/new
Name: jackpod-erp (or your choice)
Visibility: Public/Private
DO NOT initialize with README
```

### 2️⃣ Connect & Push
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 3️⃣ Configure Base URL
Edit `vite.config.ts`:
```typescript
base: '/YOUR_REPO_NAME/',
```

Then:
```bash
git add vite.config.ts
git commit -m "Configure base URL for GitHub Pages"
git push
```

### 4️⃣ Enable GitHub Pages
```
Repository → Settings → Pages
Source: GitHub Actions
```

### 5️⃣ Access Your Site
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

---

## 🛠️ Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview build locally
npm run lint         # Check code quality

# Git
git status           # Check status
git add .            # Stage changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub
git log --oneline    # View history

# Deployment
git push origin main # Auto-deploys via GitHub Actions
```

---

## 📊 Build Stats

**Optimized Bundle Sizes:**
- Main: 360 KB (88.71 KB gzipped) ⚡
- Charts: 328 KB (99.11 KB gzipped)
- React: 47 KB (16.71 KB gzipped)
- UI: 22 KB (8.01 KB gzipped)

**Total Reduction:** 58% smaller main bundle!

---

## 📁 Important Files

- `README.md` - Full documentation
- `DEPLOY.md` - Deployment guide
- `GITHUB_SETUP.md` - GitHub setup steps
- `CLEANUP_SUMMARY.md` - What was done
- `.github/workflows/deploy.yml` - Auto-deploy config

---

## ⚡ Pro Tips

1. **Always** set `base` URL for GitHub Pages
2. Check Actions tab for deployment status
3. Use `npm run preview` to test build locally
4. Commit often, push when ready
5. Each push to main = auto-deploy

---

## 🆘 Troubleshooting

**404 on deployed site?**
→ Check `base` URL in vite.config.ts

**Build fails?**
→ Run `npm run build` locally first

**Assets not loading?**
→ Verify base URL matches repo name

**Workflow fails?**
→ Check Actions tab for error details

---

**Need detailed help?** See GITHUB_SETUP.md

**Ready to deploy?** Follow the 5 steps above! 🚀
