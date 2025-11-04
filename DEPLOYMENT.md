# Deployment Guide - Netlify

This guide will help you deploy your Weather Dashboard to Netlify.

## Prerequisites

- ✅ GitHub account
- ✅ Netlify account (free tier works great)
- ✅ Git installed on your machine

---

## Step 1: Prepare Your Repository

### Initialize Git (if not already done)

```bash
git init
```

### Add all files to Git

```bash
git add .
```

### Commit your changes

```bash
git commit -m "Initial commit - Weather Dashboard"
```

---

## Step 2: Push to GitHub

### Create a new repository on GitHub
1. Go to [GitHub](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it (e.g., "weather-dashboard")
5. **Do NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

### Connect your local repository to GitHub

```bash
# Replace YOUR_USERNAME and YOUR_REPO with your actual GitHub username and repo name
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy to Netlify

### Option A: Manual Deploy via Netlify UI

1. **Log in to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign in with your GitHub account

2. **Import your project**
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your GitHub account
   - Select your weather-dashboard repository

3. **Configure build settings**
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
   - **Node version**: The netlify.toml file will handle this automatically

4. **Deploy**
   - Click "Deploy site"
   - Wait for the build to complete (usually 2-3 minutes)
   - Your site will be live at a random Netlify URL

5. **Custom domain (optional)**
   - Go to "Site settings" → "Domain management"
   - Click "Add custom domain"
   - Follow the instructions to set up your domain

---

## Step 4: Verify Deployment

### Check these items:

✅ **Site loads correctly**
- Visit your Netlify URL
- The weather dashboard should display

✅ **Search functionality works**
- Try searching for different cities
- Verify weather data loads

✅ **All routes work**
- The `_redirects` file ensures SPA routing works correctly

✅ **Performance**
- Check Lighthouse scores in Netlify dashboard

---

## Configuration Files Explained

### `netlify.toml`
This file configures your Netlify deployment:
- **Build settings**: Specifies build command and output directory
- **Redirects**: Handles SPA routing
- **Headers**: Sets security and caching headers
- **Environment**: Specifies Node.js version

### `public/_redirects`
Backup redirect rule for SPA routing. Ensures all routes serve `index.html`.

### `.gitignore`
Comprehensive ignore file that excludes:
- Dependencies (`node_modules`)
- Build output (`build`)
- Environment files (`.env*`)
- Editor files (`.vscode`, `.idea`)
- Netlify files (`.netlify`)
- OS files (`.DS_Store`, `Thumbs.db`)

---

## Continuous Deployment

Once connected to GitHub, Netlify will automatically:
- ✅ Deploy when you push to the `main` branch
- ✅ Create preview deployments for pull requests
- ✅ Run build checks before deploying

### To update your site:

```bash
# Make your changes
git add .
git commit -m "Your commit message"
git push origin main
```

Netlify will automatically rebuild and deploy!

---

## Troubleshooting

### Build fails on Netlify

**Check the build log** in Netlify dashboard:
- Look for error messages
- Verify all dependencies are in `package.json`
- Check that Node version is compatible

### Site loads but shows blank page

**Check browser console** for errors:
- Open Developer Tools (F12)
- Look for JavaScript errors
- Verify API calls are working

### Environment variables needed?

This app doesn't require environment variables since it uses the free Open-Meteo API. If you add features that need env vars:

1. Go to "Site settings" → "Environment variables"
2. Add your variables
3. Redeploy the site

---

## Performance Optimization

Your site is already optimized with:
- ✅ TailwindCSS purging unused styles
- ✅ React production build
- ✅ Caching headers for static assets
- ✅ Lighthouse plugin for monitoring

### Additional optimizations:

1. **Enable Netlify Analytics** (optional, paid)
2. **Set up custom domain** for better branding
3. **Enable HTTPS** (automatic with Netlify)

---

## Monitoring

### Netlify Dashboard provides:

- **Deploy logs**: See build output
- **Analytics**: Track visitors (paid feature)
- **Forms**: Collect user feedback (if you add forms)
- **Functions**: Add serverless functions (if needed)

---

## Cost

- **Netlify Free Tier includes:**
  - ✅ 100 GB bandwidth/month
  - ✅ 300 build minutes/month
  - ✅ Automatic HTTPS
  - ✅ Continuous deployment
  - ✅ Custom domains

This is more than enough for a personal weather dashboard!

---

## Next Steps

1. ✅ Push your code to GitHub
2. ✅ Connect to Netlify
3. ✅ Deploy and test
4. 🎉 Share your weather dashboard!

---

## Support

- **Netlify Docs**: [docs.netlify.com](https://docs.netlify.com)
- **Netlify Community**: [community.netlify.com](https://community.netlify.com)
- **Open-Meteo API**: [open-meteo.com](https://open-meteo.com)

---

**Your weather dashboard is ready for the world!** 🌤️
