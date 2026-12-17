# Deployment Guide — Render.com (Free Tier)

Deploy this Flask app on Render.com free tier. No credit card required.

## Prerequisites
1. GitHub account
2. Render account (connect with GitHub)

## Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Muzzammil218/student-info-system.git
git push -u origin main
```

## Step 2: Create Web Service on Render
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +" → "Web Service"**
3. Connect GitHub, select `student-info-system` repo
4. Configure:
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
   - **Instance Type:** Free
5. Click **"Create Web Service"**

## Step 3: Verify
1. Wait for build to complete
2. Click the live URL (e.g. `https://sis-app.onrender.com`)
3. Register, login, and test all features

## Notes (Free Tier)
- Service sleeps after 15 min inactivity (first request takes ~30s)
- Free SSL included
- SQLite database auto-created on first request

## Alternative Platforms
PythonAnywhere, Railway.app, Vercel, AWS Elastic Beanstalk, Azure App Service