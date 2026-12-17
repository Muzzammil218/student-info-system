# GitHub Pages Deployment Guide

Ye guide GitHub Pages par website deploy karne ke liye hai. Koi credit card nahi chahiye.

## Step 1: GitHub par code upload karein

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-info-system.git
git push -u origin main
```

## Step 2: GitHub Pages on karein

1. Repo par jaiye: `https://github.com/YOUR_USERNAME/student-info-system`
2. Settings tab par click karein
3. Left sidebar mein Pages par click karein
4. Source mein "Deploy from a branch" select karein
5. Branch: `main`, Folder: `/ (root)`
6. Save click karein

## Step 3: Live site dekhein

1-2 minute baad yeh link kholey:
`https://YOUR_USERNAME.github.io/student-info-system/`

Green checkmark aa jayega jab site deploy ho jayegi.

## Notes

- Free hai (public repo ke liye)
- Credit card nahi chahiye
- Data localStorage mein save hota hai
- Custom domain optional hai