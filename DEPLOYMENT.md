# 🚀 Deployment Quick Start Guide

## For Busy People: Deploy in 2 Minutes

### **Option 1: Vercel (Easiest - Recommended)**

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Connect GitHub account
4. Select `akron-multi-agnet` repository
5. Click Deploy ✅
6. Your app is live! Share the URL

**That's it.** Automatic deployments on every push to `main`.

---

### **Option 2: Netlify (Almost as Easy)**

1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect GitHub
4. Select repository
5. Click Deploy ✅

**Done.** Your site updates automatically.

---

### **Option 3: GitHub Pages (Free Hosting)**

Already configured! Just wait for the GitHub Actions to finish.

1. Push to main: `git push origin main`
2. Go to repository → Actions tab
3. Wait for workflow to complete
4. Your site: `https://acemcp.github.io/akron-multi-agnet`

---

## 🐳 Deploy with Docker (For Self-Hosted)

### Local Docker

```bash
# Build the image
docker build -f frontend/Dockerfile -t agent-builder .

# Run it
docker run -p 3000:80 agent-builder

# Visit: http://localhost:3000
```

### Push to Docker Hub & Deploy Anywhere

```bash
# Login to Docker Hub
docker login

# Tag image
docker tag agent-builder YOUR_DOCKER_USERNAME/agent-builder

# Push
docker push YOUR_DOCKER_USERNAME/agent-builder

# Deploy to any cloud:
# - AWS: Push to ECR, deploy on ECS
# - Google Cloud: Push to Artifact Registry, run on Cloud Run
# - DigitalOcean: Push to Docker Hub, deploy as App
# - Azure: Push to Container Registry, deploy on Container Instances
```

---

## 📝 Environment Variables

Before deploying, update your API endpoint:

### For Development
File: `.env.development`
```
VITE_API_BASE_URL=http://localhost:5000
```

### For Production
File: `.env.production`
```
VITE_API_BASE_URL=https://your-api-domain.com
```

Then commit and push:
```bash
git add .env.production
git commit -m "Update production API endpoint"
git push origin main
```

---

## ✅ Pre-Deployment Checklist

- [ ] All features working locally: `npm run dev`
- [ ] Production build successful: `npm run build`
- [ ] Preview works: `npm run preview`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] No linting errors: `npm run lint`
- [ ] API endpoint configured in `.env.production`
- [ ] Backend colleague confirmed they're ready

---

## 🔗 Useful Links

### Development
```bash
npm run dev        # Local dev server
npm run build      # Create production build
npm run preview    # Test production build
npm run lint       # Check code quality
npm run format     # Auto-format code
```

### Deployment Platforms
- **Vercel**: https://vercel.com (Recommended)
- **Netlify**: https://netlify.com
- **GitHub Pages**: Already configured
- **Docker Hub**: https://hub.docker.com

---

## 🐛 Troubleshooting

### "Build failed" on Vercel/Netlify
1. Check build logs
2. Ensure `.env.production` has correct API URL
3. Run `npm run build` locally to debug

### "Can't connect to API"
1. Update `VITE_API_BASE_URL` in `.env.production`
2. Ensure backend is deployed and running
3. Check CORS settings on backend

### "Module not found" error
1. Run `npm install` in frontend directory
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Check TypeScript errors: `npm run type-check`

---

## 📊 Performance Metrics

After deploying, check:
- **Vercel Analytics**: `vercel.com` dashboard
- **Netlify Analytics**: `netlify.com` dashboard
- **Lighthouse Score**: Dev Tools → Lighthouse

---

## Next Steps

1. **Deploy frontend** (you are here ✓)
2. **Deploy backend** (your colleague's part)
3. **Connect frontend to backend** API
4. **Set up monitoring** (optional: Sentry, LogRocket)
5. **Configure domain** (optional: custom domain setup)

---

**Questions?** Check the full README.md or the deployment logs in your platform.
