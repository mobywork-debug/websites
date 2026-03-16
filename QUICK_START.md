# 🚀 Quick Start Guide - Get Your App Running in 5 Minutes!

## 📋 Step-by-Step Instructions

### Step 1: Install Node.js (REQUIRED - One-time only)

**Why?** Node.js runs the backend server that handles user login, database, and assessments.

1. **Go to**: https://nodejs.org/
2. **Download**: Click the big green button that says "LTS" (Long Term Support)
3. **Install**: 
   - Double-click the downloaded file
   - Click "Next" → "Next" → "Next" → "Install"
   - ✅ Make sure "Add to PATH" is checked
4. **Restart**: Close and reopen PowerShell (or restart your computer)

**How to verify it worked:**
- Open PowerShell
- Type: `node --version`
- You should see something like `v20.x.x`

---

### Step 2: Install Dependencies (One-time only)

**Method A - Easy Way (Double-click):**
1. Find `START.bat` in your project folder
2. Double-click it
3. It will automatically install everything and start the server!

**Method B - Manual Way (PowerShell):**
1. Open PowerShell
2. Navigate to your project:
   ```powershell
   cd "c:\Users\mobyy\OneDrive\Documents\mental health web"
   ```
3. Install dependencies:
   ```powershell
   npm install
   ```
4. Wait for it to finish (may take 1-2 minutes)

---

### Step 3: Start the Server

**Method A - Easy Way:**
- Double-click `START.bat` (if you haven't already)

**Method B - Manual Way:**
```powershell
npm start
```

**You should see:**
```
✓ Database initialized successfully
✓ Server running on port 3000
✓ Visit http://localhost:3000 to access the application
```

---

### Step 4: Open the App

1. **Open your web browser** (Chrome, Edge, or Firefox)
2. **Go to**: http://localhost:3000
3. **You should see** the MindVoice landing page!

---

### Step 5: Create Your Account

1. Click **"Get Started"** or **"Register"**
2. Fill in:
   - Full Name: (e.g., John Doe)
   - Email: (e.g., john@example.com)
   - Password: (minimum 8 characters)
   - Confirm Password: (same as above)
3. Check the terms and conditions box
4. Click **"Create Account"**
5. **You're in!** You'll be redirected to your dashboard

---

### Step 6: Take Your First Assessment

1. On your dashboard, you'll see three options:
   - **PHQ-9** (Depression - 9 questions)
   - **GAD-7** (Anxiety - 7 questions)
   - **PCL-5** (PTSD - 20 questions)

2. Click **"Start Voice Assessment"** on any one

3. The questionnaire page will open

4. Answer the questions using:
   - 🎤 **Voice** (click the microphone button)
   - ⌨️ **Keyboard** (click the answer buttons)

5. Complete all questions

6. View your results!

---

## 🎯 Common Tasks

### How to Log In Later
1. Go to http://localhost:3000/login.html
2. Enter your email and password
3. Click "Sign In"

### How to Log Out
- Click the **"Logout"** button in the top-right corner

### How to View Past Assessments
- Go to your dashboard
- Scroll down to "Your Assessment History"
- Click **"View Details"** on any assessment

### How to Stop the Server
- In PowerShell, press **Ctrl + C**
- Type `Y` and press Enter

### How to Restart the Server
- Double-click `START.bat` again
- OR run `npm start` in PowerShell

---

## 🎨 What Each Page Does

### **index.html** (Landing Page)
- Public homepage
- Describes the app
- Shows available assessments
- Links to register/login

### **register.html** (Sign Up)
- Create new account
- Validates password strength
- Redirects to dashboard after success

### **login.html** (Sign In)
- Login with email/password
- "Remember me" option
- Redirects to dashboard or admin panel

### **dashboard.html** (User Dashboard)
- Choose an assessment
- View assessment history
- See your past scores
- Access crisis resources

### **questionnaire.html** (Assessment)
- Take the selected assessment
- Voice or text input
- Progress tracking
- Submit answers

### **results.html** (Results Page)
- View your score
- Severity level
- Recommendations
- Treatment information

### **admin.html** (Admin Panel)
- View all users
- See all assessments
- Send messages to users
- Track high-priority cases

---

## 🔐 Creating an Admin Account

By default, all registered users have the "user" role. To make yourself an admin:

### Option 1: Using DB Browser for SQLite
1. Download: https://sqlitebrowser.org/
2. Install and open it
3. Click "Open Database"
4. Navigate to: `c:\Users\mobyy\OneDrive\Documents\mental health web\server\mindvoice.db`
5. Go to "Browse Data" tab
6. Select "users" table
7. Find your account
8. Double-click the "role" field
9. Change "user" to "admin"
10. Click "Write Changes"
11. Restart the server
12. Log in again - you now have admin access!

### Option 2: Using PowerShell (Advanced)
```powershell
# Install SQLite command-line tool first, then:
sqlite3 "server/mindvoice.db" "UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';"
```

---

## 🐛 Troubleshooting

### "npm is not recognized"
- **Problem**: Node.js not installed or not in PATH
- **Solution**: Install Node.js and restart PowerShell

### "Port 3000 is already in use"
- **Problem**: Server is already running
- **Solution**: Either close the running server or change port:
  ```powershell
  $env:PORT=3001
  npm start
  ```

### "Cannot find module"
- **Problem**: Dependencies not installed
- **Solution**: Run `npm install`

### Can't login / Register doesn't work
- **Problem**: Server not running
- **Solution**: Make sure server is running (`npm start`)

### Forgot password
- **Problem**: No password reset feature yet
- **Solution**: Delete and recreate account, or manually update in database

### Page won't load
- **Problem**: Server not running or wrong URL
- **Solution**: 
  1. Check server is running
  2. Use http://localhost:3000 (not https)
  3. Check console for errors (F12 in browser)

---

## 📁 Project Structure

```
mental health web/
│
├── START.bat              ← Double-click to start!
├── SETUP_GUIDE.md         ← Detailed setup instructions
├── FIXES_SUMMARY.md       ← What I fixed
├── package.json           ← Project dependencies
│
├── server/
│   ├── server.js          ← Backend code
│   └── mindvoice.db       ← Database (created automatically)
│
├── js/
│   ├── app.js             ← Main app logic
│   ├── questionnaires.js  ← Assessment questions
│   ├── voice.js           ← Voice recognition
│   └── admin.js           ← Admin features
│
├── css/
│   └── styles.css         ← Styling
│
└── *.html                 ← Web pages
```

---

## 🎯 What Works Now

✅ User Registration
✅ User Login/Logout
✅ Protected Routes (must be logged in)
✅ Dashboard Access
✅ Assessment Selection (PHQ-9, GAD-7, PCL-5)
✅ Voice-Guided Questionnaires
✅ Automatic Scoring
✅ Results Display
✅ Assessment History
✅ Admin Dashboard
✅ Admin Messaging
✅ Database Storage (SQLite)
✅ Secure Password Hashing
✅ JWT Authentication
✅ Dark/Light Theme Toggle

---

## 🌟 Pro Tips

1. **Use Chrome** for best voice recognition
2. **Allow microphone access** when prompted
3. **Take assessments in quiet environment** for accurate voice input
4. **Check assessment history** to track your progress over time
5. **Use dark mode** for better eye comfort (toggle in top-right)

---

## 📞 Need More Help?

1. Read `FIXES_SUMMARY.md` for technical details
2. Check `SETUP_GUIDE.md` for advanced options
3. Look at browser console (F12) for error messages
4. Make sure server is running before accessing pages

---

## 🎉 You're All Set!

Your mental health assessment platform is ready to use!

**Remember:**
- Double-click `START.bat` to start the server
- Go to http://localhost:3000 in your browser
- Create an account and start assessing!

**Important:** This is for personal/educational use. For clinical purposes, consult healthcare professionals.
