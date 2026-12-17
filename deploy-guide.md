# Deployment Guide — GitHub Pages (100% Free)

Deploy your static Student Information System on GitHub Pages. **No credit card required.**

## Prerequisites

1. GitHub account — [signup](https://github.com/signup)
2. This project code in a GitHub repository

## Step 1: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Static Student Information System"

# Create repo on GitHub, then add remote and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-info-system.git
git push -u origin main
```

## Step 2: Enable GitHub Pages

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/student-info-system`
2. Click **Settings** tab
3. In the left sidebar, click **Pages**
4. Under "Build and deployment" → "Source", select **Deploy from a branch**
5. Under "Branch", select **`main`** and folder **`/ (root)`**
6. Click **Save**

## Step 3: Access Your Live Site

Wait 1-2 minutes, then visit:
`https://YOUR_USERNAME.github.io/student-info-system/`

Your site will appear with a green checkmark in the Pages section once deployed.

## ✅ Features Tested on GitHub Pages

| Feature | Status |
|---------|--------|
| Student registration | ✅ Works (localStorage) |
| Student login | ✅ Works (simulated) |
| View all students | ✅ Works |
| Add new student | ✅ Works |
| Edit/Delete student | ✅ Works |
| Courses & grades | ✅ Works |
| Responsive design | ✅ Works |
| HTTPS (SSL) | ✅ Automatic |

## ⚠️ Important Notes

| Item | Detail |
|------|--------|
| **Cost** | 100% free (public repos) |
| **Credit Card** | Not required |
| **Database** | Browser localStorage (demo data resets on clear) |
| **Backend** | None (static site) |
| **Custom Domain** | Supported (optional, free) |

## 🔄 Alternative: If you need a real backend

For a real database-backed app on free tier:
- **PythonAnywhere** (free tier, Flask/Django)
- **Railway.app** (free trial)
- **Render** (requires credit card for free tier now)