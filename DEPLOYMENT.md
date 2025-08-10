# 🚀 Deployment Guide - Pakistan Quiz Game

This guide will help you deploy your Pakistan Quiz Game to Vercel through GitHub.

## 📋 Prerequisites

1. **GitHub Account**: Make sure you have a GitHub account
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
3. **Node.js**: Version 18 or higher installed

## 🔧 Step 1: Prepare Your Local Project

1. **Initialize Git Repository** (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Pakistan Quiz Game for Kids"
```

2. **Test Locally**:
```bash
npm install
npm run dev
```
Visit `http://localhost:3000` to ensure everything works.

## 📤 Step 2: Push to GitHub

1. **Create a New Repository on GitHub**:
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it `pakistan-quiz-game`
   - Make it public
   - Don't initialize with README (we already have one)

2. **Push Your Code**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/pakistan-quiz-game.git
git branch -M main
git push -u origin main
```

## 🌐 Step 3: Deploy to Vercel

### Option A: Automatic Deployment (Recommended)

1. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"

2. **Import Repository**:
   - Select your `pakistan-quiz-game` repository
   - Vercel will automatically detect it's a Next.js project
   - Click "Deploy"

3. **Configuration** (usually automatic):
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

### Option B: Manual Deployment

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Deploy**:
```bash
vercel
```

3. **Follow the prompts**:
   - Link to existing project or create new
   - Confirm settings
   - Deploy!

## ✅ Step 4: Verify Deployment

1. **Check Your Live URL**: Vercel will provide a URL like `https://your-project.vercel.app`

2. **Test the Application**:
   - Welcome screen loads correctly
   - Quiz questions appear
   - Scoring works
   - Results screen displays
   - All animations work

3. **Custom Domain** (Optional):
   - In Vercel dashboard, go to your project
   - Settings → Domains
   - Add your custom domain

## 🔄 Step 5: Continuous Deployment

Once set up, every push to your `main` branch will automatically deploy:

```bash
git add .
git commit -m "Update quiz questions"
git push
```

Vercel will automatically build and deploy your changes!

## 🛠️ Troubleshooting

### Common Issues:

1. **Build Fails**:
   - Check `npm run build` works locally
   - Verify all dependencies are in `package.json`
   - Check for TypeScript errors

2. **Styling Issues**:
   - Ensure Tailwind CSS is properly configured
   - Check `tailwind.config.js` includes all paths

3. **Animations Not Working**:
   - Verify Framer Motion is installed
   - Check browser console for errors

### Environment Variables (if needed):
- Add any environment variables in Vercel dashboard
- Project Settings → Environment Variables

## 📱 Mobile Testing

1. **Test on Mobile Devices**:
   - Use your phone to visit the deployed URL
   - Test touch interactions
   - Verify responsive design

2. **PWA Features** (Optional):
   - Add PWA manifest for app-like experience
   - Enable offline functionality

## 🎉 Success!

Your Pakistan Quiz Game is now live and accessible to kids worldwide! 

**Share your deployed URL with:**
- Schools and teachers
- Parents and families
- Educational communities
- Social media

## 🔗 Useful Links

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [GitHub Pages Alternative](https://pages.github.com/)

---

**Happy Deploying! 🚀🇵🇰**
