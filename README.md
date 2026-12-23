# Student Information System (SIS)

A simple Student Information System built with HTML, CSS, Bootstrap, and JavaScript. Hosted on GitHub Pages for the Cloud Computing assignment.

![License](https://img.shields.io/badge/license-Unspecified-blue)
![Status](https://img.shields.io/badge/status-Active-brightgreen)

**Live Demo**: [https://yourusername.github.io/student-info-system](https://yourusername.github.io/student-info-system)

## Features

- Student registration and roll-number lookup login (demo only)
- View all students (Read)
- Add new student (Create)
- Edit/Delete student records
- Course and grade management
- Responsive UI with Bootstrap 5
- Data stored in browser localStorage


## Technology Stack

**Frontend:**
- HTML5 & CSS3
- Bootstrap 5 (Responsive UI Framework)
- JavaScript (ES6+)

**Storage:**
- Browser localStorage (Client-side data persistence)

**Hosting & Deployment:**
- GitHub Pages (Static hosting)
- Git (Version control)

**Development Tools:**
- Visual Studio Code
- Live Server extension

## Project Structure

```
student-info-system/
├── index.html          # Main dashboard
├── students.html       # View all students
├── add-student.html    # Add new student
├── courses.html        # Course & grade management
├── login.html          # Login page
├── register.html       # Student registration
├── css/
│   └── style.css       # Custom styles
├── js/
│   └── app.js          # Application logic
├── assets/
│   └── images/         # Images and icons
├── README.md           # Documentation
└── deploy-guide.md     # Deployment guide
```

## Live Demo

🌐 **Access the application**: https://muzzammil218.github.io/student-info-system/

### Demo Credentials
- **Login via Roll Number**: Any 6-digit roll number (e.g., 123456)
- Note: This is a demo - it only validates if the roll number format exists

## Features

### Option 1: Live URL (GitHub Pages)
The application is hosted and can be accessed directly at:
```
https://muzzammil218.github.io/student-info-system/
```

### Option 2: Local Development
Open `index.html` directly in your browser:

```bash
cd student-info-system
# Open index.html in your browser
```

Or use a local server for better compatibility:

**Using Python:**
```bash
python -m http.server 8000
# Then open http://localhost:8000
```

**Using Node.js (npx):**
```bash
npx http-server -p 8000
# Then open http://localhost:8000
```

**Using VS Code Live Server:**
- Right-click on `index.html`
- Select "Open with Live Server"

## Security Notes

⚠️ **Important Limitations:**

- **No Backend**: This is a static demo with no server-side component
- **localStorage Only**: Data persists only in the user's browser and is not shared across devices
- **Demo Authentication**: Login validates roll number format only - **NOT secure authentication**
- **No Real Data**: Do not store actual student records or sensitive information
- **Cross-Browser**: Data is browser-specific (Chrome data won't sync with Firefox)

## Deployment to GitHub Pages

1. **Create a GitHub repository**
2. **Push your code:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/Muzzammil218/student-info-system.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Select `main` branch as source
   - Click "Save"
   - Your site will be live at: `https://Muzzammil218.github.io/student-info-system/`

For detailed deployment steps, see [deploy-guide.md](deploy-guide.md)

## Assignment Submission Checklist

- [x] Source Code: GitHub repository
- [x] Live URL: GitHub Pages URL
- [x] Documentation: README.md + deploy-guide.md

## Future Enhancements

Potential improvements for production use:
- 🔄 Backend API with Node.js/Express or Python/FastAPI
- 🗄️ Database integration (PostgreSQL, MongoDB)
- 🔐 Secure authentication (JWT, OAuth)
- 📧 Email notifications
- 📊 Reports and analytics
- 📱 Mobile app version

## License

This project is created as part of a Cloud Computing assignment for SMIU.

## Contact

**Student Name**: Muhammad Muzzammil  
**Roll Number**: BIT-24S-035  
**Course**: Cloud Computing  
**University**: Sindh Madressatul Islam University (SMIU)

---

Made using HTML, CSS, Bootstrap & JavaScript
