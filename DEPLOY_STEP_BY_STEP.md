# 🚀 Step-by-Step Deployment Guide

Choose your preferred platform and follow the steps. Each takes **2-5 minutes**.

---

## Option 1: Vercel (Recommended - Easiest) ⭐

### Why Vercel?
- Zero configuration
- Automatic deployments on every push
- Built specifically for React
- Free tier is generous
- Best performance

### Step-by-Step

**Step 1: Create Vercel Account**
1. Go to https://vercel.com
2. Click "Sign up" 
3. Sign in with GitHub (click "GitHub" button)
4. Authorize Vercel to access GitHub

**Step 2: Import Project**
1. After login, click "New Project"
2. Find "akron-multi-agnet" in the list
3. Click "Import"

**Step 3: Configure**
1. Select "Frontend" folder (or leave as is)
2. Click "Deploy" button
3. Wait for build to complete (~2-3 min)

**Step 4: Set Environment Variables**
1. Go to "Settings" → "Environment Variables"
2. Add these variables:
   ```
   Name: VITE_API_BASE_URL
   Value: https://your-backend-api.com
   ```
3. Click "Save"

**Step 5: Redeploy**
1. Go to "Deployments"
2. Click "Redeploy" on latest deployment
3. Wait for build to complete

**Done!** 🎉
- Your site is live at the provided URL
- Updates automatically when you push to GitHub

---

## Option 2: Netlify (Also Easy) ⭐

### Why Netlify?
- Great free tier
- Excellent documentation
- Easy environment variable setup
- Good analytics

### Step-by-Step

**Step 1: Create Netlify Account**
1. Go to https://netlify.com
2. Click "Sign up"
3. Choose "GitHub" option
4. Authorize Netlify

**Step 2: Create New Site**
1. Click "New site from Git"
2. Click "GitHub"
3. Select "akron-multi-agnet" repository

**Step 3: Configure Build Settings**
1. Build command: `cd frontend && npm install && npm run build`
2. Publish directory: `frontend/dist`
3. Click "Deploy site"

**Step 4: Wait & Verify**
- Netlify builds your site (~3 min)
- You get a .netlify.app URL
- Check your site works

**Step 5: Set Environment Variables (Optional)**
1. Go to "Site settings"
2. Click "Build & Deploy" → "Environment"
3. Add variable:
   ```
   VITE_API_BASE_URL = https://your-api.com
   ```
4. Trigger redeploy

**Done!** 🎉
- Your site lives at the provided URL
- Auto-updates on GitHub push

---

## Option 3: GitHub Pages (Free & Fast) 🆓

### Why GitHub Pages?
- Built into GitHub
- Completely free
- Already configured with CI/CD
- Perfect for public projects

### Step-by-Step

**Step 1: Verify Workflow**
1. Go to your repository on GitHub
2. Click "Actions" tab
3. Look for workflow: "Deploy to GitHub Pages"
4. Should show ✅ green checkmark

**Step 2: Enable GitHub Pages**
1. Go to repository "Settings"
2. Scroll to "Pages" section
3. Under "Source", select "GitHub Actions"
4. Leave other options default

**Step 3: Check Deployment**
1. Click "Actions" tab again
2. Click latest workflow run
3. Wait for ✅ green checkmark
4. Your site is at: `https://acemcp.github.io/akron-multi-agnet`

**Step 4: Updates (Automatic)**
Every time you push:
```bash
git push origin main
```
GitHub automatically:
1. Runs tests
2. Builds project
3. Deploys to your URL

**Done!** 🎉
- Live at GitHub Pages URL
- Auto-deploys on push

---

## Option 4: Docker (Self-Hosted) 🐳

### Why Docker?
- Works anywhere (cloud, server, laptop)
- Full control over infrastructure
- Great for learning

### Step-by-Step

**Step 1: Install Docker**
1. Download from https://docker.com/download
2. Install and open Docker Desktop
3. Wait for "Docker is running"

**Step 2: Build Image**
```bash
cd /Users/yashkhot/Desktop/Agent-Builder/akron-multi-agnet
docker build -f frontend/Dockerfile -t agent-builder-frontend:latest .
```

**Step 3: Run Locally**
```bash
docker run -p 3000:80 agent-builder-frontend:latest
```

**Step 4: Test**
1. Open http://localhost:3000
2. You should see your app working
3. Press CTRL+C to stop

**Step 5: Deploy to Cloud**

**Option A: Docker Hub**
```bash
# Login
docker login

# Tag image
docker tag agent-builder-frontend:latest YOUR_USERNAME/agent-builder-frontend:latest

# Push
docker push YOUR_USERNAME/agent-builder-frontend:latest
```

Then deploy from Docker Hub to:
- AWS (ECS, EC2)
- Google Cloud (Cloud Run)
- Azure (Container Instances)
- DigitalOcean (App Platform)
- Heroku

**Option B: Use Docker Compose**
```bash
docker-compose up -d
```
Runs locally with all services (uncomment backend when ready).

**Done!** 🎉
- Running in Docker container
- Can deploy to any cloud

---

## Option 5: Manual Deployment (Learning)

### For understanding the process

**Step 1: Build Locally**
```bash
cd frontend
npm install
npm run build
```

**Step 2: Create Server Folder**
```bash
mkdir -p ~/myapp/dist
cp -r frontend/dist/* ~/myapp/dist/
```

**Step 3: Set Up Web Server**
```bash
# Using Python (already on Mac)
cd ~/myapp/dist
python -m http.server 8000
```

**Step 4: Access**
- Open http://localhost:8000
- Your app works!

**Step 5: Deploy to Real Server**
- Get a server (AWS, DigitalOcean, Linode)
- Upload dist/ folder
- Configure web server (Nginx, Apache)
- Point domain to server

---

## After Deploying: Environment Variables

Your app needs to know where the backend API is.

### For Each Platform:

**Vercel:**
```
Settings → Environment Variables
Add: VITE_API_BASE_URL = https://api.yourdomain.com
```

**Netlify:**
```
Site settings → Build & Deploy → Environment
Add: VITE_API_BASE_URL = https://api.yourdomain.com
```

**GitHub Pages:**
```
In .env.production (commit to git):
VITE_API_BASE_URL=https://api.yourdomain.com
```

**Docker:**
```bash
docker run -e VITE_API_BASE_URL=https://api.yourdomain.com -p 3000:80 agent-builder
```

---

## Testing Your Deployment

After going live, test these things:

```bash
# 1. Page loads
curl https://your-site.com

# 2. Check console for errors
# Open browser DevTools (F12)
# Click Console tab
# Should see no red errors

# 3. Check network requests
# DevTools → Network tab
# Try running a workflow
# Should see API calls

# 4. Check performance
# DevTools → Lighthouse
# Run audit
# Score should be >80

# 5. Mobile test
# Open on phone
# Make sure it looks good
```

---

## Troubleshooting

### "Build Failed"

**Check logs:**
- Vercel: Dashboard → Deployments → Click failed build
- Netlify: Site → Deploys → Click failed deploy → Scroll to error
- GitHub: Actions → Click failed workflow

**Common causes:**
```bash
# Missing dependencies
npm install

# TypeScript errors
npm run type-check

# API endpoint wrong
# Edit .env.production
# Redeploy
```

### "Blank Page"

```bash
# Test locally first
npm run build
npm run preview

# Check:
# 1. index.html exists
# 2. dist/ folder was created
# 3. No console errors (F12)
```

### "Can't Connect to API"

```bash
# In browser console (F12):
# Try fetching from your API:
fetch('https://your-api.com/health')
  .then(r => r.json())
  .then(console.log)

# If fails: Backend not running or wrong URL
```

### "Styles not loading"

```bash
# Usually means CSS path issue
# Check browser Network tab (F12)
# Should see CSS files loading

# Solution: Check vite.config.ts
# base: '/' should match deployment path
```

---

## Rollback (Go Back to Previous Version)

**Vercel:**
1. Dashboard → Deployments
2. Click previous deployment
3. Click "Redeploy"

**Netlify:**
1. Site → Deploys
2. Click previous deploy
3. Click "Publish deploy"

**GitHub Pages:**
1. Actions → workflow runs
2. Click previous successful run
3. It's already deployed

---

## Custom Domain (Optional)

**Vercel:**
```
Project Settings → Domains
Add your domain
Follow DNS instructions
```

**Netlify:**
```
Site settings → Domain management
Add domain
Follow DNS instructions
```

**GitHub Pages:**
```
Settings → Pages → Custom domain
Add domain
```

---

## Performance Tips

After deploying:

```bash
# Optimize build
npm run build

# Check bundle size
npm run preview

# Monitor performance
# Vercel Analytics (automatic)
# Netlify Analytics (automatic)
# Lighthouse (DevTools → F12)

# Reduce bundle size
# Use: Dynamic imports
# Example: const Editor = lazy(() => import('./pages/Editor'))
```

---

## Next Steps

1. ✅ Pick a platform (recommend: Vercel)
2. ✅ Follow steps above
3. ✅ Test your deployed site
4. ✅ Share your URL with team
5. ✅ Wait for backend colleague to deploy API
6. ✅ Test full integration
7. ✅ Celebrate! 🎉

---

## Quick Reference

| Platform | Setup Time | Command | Result |
|----------|-----------|---------|--------|
| Vercel | 2 min | UI only | https://app-name.vercel.app |
| Netlify | 2 min | UI only | https://app-name.netlify.app |
| GitHub Pages | 1 min | Auto | https://user.github.io/repo |
| Docker | 5 min | `docker build` | http://localhost:3000 |
| Manual | 10 min | `npm run build` | Your own server |

---

## Help & Support

**If stuck:**
1. Check logs in platform dashboard
2. Run `npm run build` locally
3. Check `.env.production` file
4. Ask in team chat

**Useful links:**
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages: https://pages.github.com
- Docker Docs: https://docs.docker.com

---

**You've got this! Choose Vercel for the easiest experience. 🚀**
