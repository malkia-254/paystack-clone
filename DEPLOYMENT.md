# 🚀 GitHub Deployment Guide

This guide will help you deploy your Paystack Clone to GitHub and set up a live demo.

## 📋 Prerequisites

- GitHub account
- Git installed on your local machine
- Node.js v16+ installed
- Active internet connection

## 🛠️ Step-by-Step Deployment

### 1. Create GitHub Repository

1. **Log in to GitHub** at [github.com](https://github.com)
2. **Click the "+" icon** in the top right corner
3. **Select "New repository"**
4. **Fill in repository details:**
   - Repository name: `paystack-clone`
   - Description: `A full-stack Paystack clone with React, Node.js, and Stripe`
   - Visibility: Public (recommended for demos)
   - ✅ Add a README file (we already have one)
   - ✅ Add .gitignore (we already have one)
   - ✅ Choose a license (MIT recommended)

5. **Click "Create repository"**

### 2. Push Your Local Repository to GitHub

1. **Copy the repository URL** from GitHub (Quick setup section)
2. **Add remote origin:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/paystack-clone.git
   ```

3. **Push to GitHub:**
   ```bash
   git branch -M main
   git push -u origin main
   ```

### 3. Deploy Frontend to Vercel (Recommended)

#### Option A: Vercel Deployment

1. **Sign up at [vercel.com](https://vercel.com)**
2. **Click "New Project"**
3. **Import your GitHub repository**
4. **Configure settings:**
   - Framework Preset: Create React App
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

5. **Add Environment Variables:**
   ```
   REACT_APP_SUPABASE_URL=your-supabase-url
   REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
   REACT_APP_BACKEND_URL=your-backend-url
   ```

6. **Click "Deploy"**

#### Option B: Netlify Deployment

1. **Sign up at [netlify.com](https://netlify.com)**
2. **Click "New site from Git"**
3. **Connect to GitHub**
4. **Select your repository**
5. **Configure build settings:**
   - Build command: `cd frontend && npm run build`
   - Publish directory: `frontend/build`
   - Add environment variables

6. **Click "Deploy site"**

### 4. Deploy Backend to Railway (Recommended)

1. **Sign up at [railway.app](https://railway.app)**
2. **Click "New Project"**
3. **Deploy from GitHub repo**
4. **Select your paystack-clone repository**
5. **Configure environment variables:**
   ```
   PORT=5000
   NODE_ENV=production
   SUPABASE_URL=your-supabase-url
   SUPABASE_ANON_KEY=your-supabase-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   FRONTEND_URL=https://your-frontend-url.vercel.app
   ```

6. **Set deployment path to `backend`**
7. **Click "Deploy"**

### 5. Update Environment Variables

After deploying both frontend and backend, update the frontend environment variables with your actual backend URL.

## 🔧 Alternative Deployment Options

### Heroku Backend Deployment

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set SUPABASE_URL=your-supabase-url
heroku config:set STRIPE_SECRET_KEY=your-stripe-secret-key

# Deploy
git subtree push --prefix backend heroku main
```

### DigitalOcean App Platform

1. **Create account at [digitalocean.com](https://digitalocean.com)**
2. **Create new App**
3. **Connect GitHub repository**
4. **Configure components:**
   - Frontend: Static Site (from `frontend/build`)
   - Backend: Node.js service (from `backend`)
5. **Add environment variables**
6. **Deploy**

## 🌐 Setting Up Custom Domains

### Vercel Custom Domain

1. **Go to Vercel dashboard**
2. **Select your project**
3. **Click "Domains" tab**
4. **Add your custom domain**
5. **Update DNS records** as instructed

### Railway Custom Domain

1. **Go to Railway dashboard**
2. **Select your project**
3. **Click "Settings" tab**
4. **Add custom domain**
5. **Configure DNS records**

## 🔒 Security Considerations

### Environment Variables

- **Never commit** `.env` files to Git
- **Use different keys** for development and production
- **Rotate keys** regularly
- **Use webhook secrets** for Stripe

### HTTPS

- **Always use HTTPS** in production
- **Configure SSL certificates**
- **Update CORS settings** for production URLs

## 📊 Monitoring and Analytics

### Vercel Analytics

1. **Go to Vercel dashboard**
2. **Select your project**
3. **Click "Analytics" tab**
4. **Enable analytics**

### Railway Logs

1. **Go to Railway dashboard**
2. **Select your project**
3. **View logs** in real-time
4. **Set up alerts** for errors

## 🚀 CI/CD Pipeline

### GitHub Actions for Auto-Deployment

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd frontend && npm ci
      - run: cd frontend && npm run build
      - uses: vercel/action@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: frontend

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: railway-app/railway-action@v1
        with:
          api-token: ${{ secrets.RAILWAY_TOKEN }}
          service: your-service-id
```

## 🐛 Troubleshooting

### Common Issues

1. **Build fails on Vercel**
   - Check `package.json` scripts
   - Verify environment variables
   - Check build logs for errors

2. **Backend connection refused**
   - Verify CORS settings
   - Check environment variables
   - Ensure backend is running

3. **Stripe webhooks not working**
   - Verify webhook URL is accessible
   - Check webhook secret
   - Test with Stripe CLI

### Debug Commands

```bash
# Check build locally
cd frontend && npm run build

# Test backend locally
cd backend && npm start

# Check environment variables
printenv | grep REACT_APP
```

## 📈 Performance Optimization

### Frontend Optimization

1. **Enable code splitting**
2. **Optimize images**
3. **Use lazy loading**
4. **Minimize bundle size**

### Backend Optimization

1. **Enable caching**
2. **Use connection pooling**
3. **Optimize database queries**
4. **Implement rate limiting**

## 🔄 Updating Your Deployment

### Making Changes

1. **Make changes locally**
2. **Test thoroughly**
3. **Commit and push to GitHub**
4. **Auto-deployment triggers**
5. **Verify deployment**

### Rollback Strategy

1. **Use Git tags for releases**
2. **Keep previous deployments**
3. **Monitor for issues**
4. **Rollback if necessary**

## 📞 Support

If you encounter issues during deployment:

1. **Check deployment logs**
2. **Verify environment variables**
3. **Test locally first**
4. **Consult documentation**
5. **Create GitHub issue**

---

**🎉 Congratulations!** Your Paystack Clone is now deployed and live on GitHub!

Remember to:
- 📊 **Monitor performance**
- 🔒 **Keep dependencies updated**
- 📝 **Document any issues**
- 🚀 **Continuously improve**
