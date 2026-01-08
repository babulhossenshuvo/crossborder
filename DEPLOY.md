# Deployment Guide

This guide covers various deployment options for the JackPod ERP System.

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Code linted and formatted
- [ ] Production build successful (`npm run build`)
- [ ] Environment variables configured
- [ ] Base URL configured (if deploying to subdirectory)

## 🚀 Deployment Options

### 1. GitHub Pages (Recommended for Static Hosting)

#### Automatic Deployment with GitHub Actions

This project includes a GitHub Actions workflow for automatic deployment.

**Steps:**

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click on **Settings**
   - Navigate to **Pages** in the left sidebar
   - Under **Source**, select **GitHub Actions**

3. **Configure base URL** (if needed)
   
   Update `vite.config.ts`:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```

4. **Commit and push the changes**
   ```bash
   git add vite.config.ts
   git commit -m "Configure base URL for GitHub Pages"
   git push
   ```

5. **Wait for deployment**
   - GitHub Actions will automatically build and deploy
   - Check the **Actions** tab to monitor progress
   - Once complete, your site will be live at: `https://yourusername.github.io/your-repo-name/`

#### Manual Deployment to GitHub Pages

If you prefer manual deployment:

```bash
# Build the project
npm run build

# Install gh-pages (if not already installed)
npm install -g gh-pages

# Deploy
gh-pages -d dist
```

---

### 2. Vercel

Vercel offers zero-configuration deployment for Vite projects.

**Steps:**

1. **Install Vercel CLI** (optional)
   ```bash
   npm install -g vercel
   ```

2. **Deploy via CLI**
   ```bash
   vercel
   ```

3. **Or deploy via GitHub**
   - Go to [vercel.com](https://vercel.com)
   - Click **Import Project**
   - Select your GitHub repository
   - Vercel will auto-detect Vite and configure everything
   - Click **Deploy**

**Configuration:**
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

---

### 3. Netlify

Netlify provides continuous deployment from Git.

**Steps:**

1. **Deploy via Drag & Drop**
   - Build your project: `npm run build`
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder

2. **Or deploy via Git**
   - Go to [netlify.com](https://netlify.com)
   - Click **New site from Git**
   - Connect your GitHub repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click **Deploy site**

**netlify.toml** (optional):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### 4. AWS S3 + CloudFront

For enterprise-grade hosting with CDN.

**Steps:**

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket**
   - Go to AWS S3 Console
   - Create a new bucket
   - Enable static website hosting
   - Set index document to `index.html`

3. **Upload files**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

4. **Configure CloudFront** (optional but recommended)
   - Create a CloudFront distribution
   - Set origin to your S3 bucket
   - Configure custom error responses (404 → /index.html)

5. **Set bucket policy**
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::your-bucket-name/*"
       }
     ]
   }
   ```

---

### 5. Docker

For containerized deployment.

**Dockerfile:**
```dockerfile
# Build stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**Build and run:**
```bash
docker build -t jackpod-erp .
docker run -p 8080:80 jackpod-erp
```

---

## 🔧 Environment Variables

For production deployments, set these environment variables:

```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=JackPod ERP
VITE_APP_VERSION=1.0.0
```

**Platform-specific configuration:**

- **Vercel**: Add in Project Settings → Environment Variables
- **Netlify**: Add in Site Settings → Build & Deploy → Environment
- **GitHub Pages**: Use GitHub Secrets and reference in workflow

---

## 🔍 Post-Deployment Verification

After deployment, verify:

1. ✅ Site loads correctly
2. ✅ All routes work (no 404 errors)
3. ✅ Assets load properly (images, fonts, etc.)
4. ✅ API connections work (if applicable)
5. ✅ Console has no errors
6. ✅ Mobile responsiveness
7. ✅ Performance metrics (Lighthouse score)

---

## 🐛 Troubleshooting

### Issue: 404 on page refresh

**Solution**: Configure your hosting platform to redirect all routes to `index.html`

- **Netlify**: Add `_redirects` file or use `netlify.toml`
- **Vercel**: Add `vercel.json` with rewrites
- **GitHub Pages**: Use hash router or configure 404.html

### Issue: Assets not loading

**Solution**: Check the `base` configuration in `vite.config.ts`

### Issue: Environment variables not working

**Solution**: Ensure variables are prefixed with `VITE_` and rebuild the project

---

## 📞 Support

For deployment issues, please:
1. Check the build logs
2. Verify environment configuration
3. Review platform-specific documentation
4. Open an issue on GitHub

---

**Happy Deploying! 🚀**
