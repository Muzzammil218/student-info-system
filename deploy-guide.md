# GitHub Pages Deployment Guide

Deploy your static Student Information System on GitHub Pages. No credit card required.

## Step 1: Upload code to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-info-system.git
git push -u origin main
```

## Step 2: Enable GitHub Pages

1. Go to your repo: `https://github.com/YOUR_USERNAME/student-info-system`
2. Click Settings tab
3. Click Pages in left sidebar
4. Under Source, select "Deploy from a branch"
5. Branch: `main`, Folder: `/ (root)`
6. Click Save

## Step 3: Visit your live site

Wait 1-2 minutes, then visit:
`https://YOUR_USERNAME.github.io/student-info-system/`

Green checkmark appears when deployed.

## Notes

- Free for public repos
- No credit card needed
- Data saved in localStorage
- Custom domain optional
