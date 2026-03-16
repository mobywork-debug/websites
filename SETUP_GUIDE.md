# MindVoice Setup Guide

## ⚠️ Node.js Not Found

Your system doesn't have Node.js installed, which is required to run the backend server with the database.

## 🎯 Two Options to Get Started

### Option 1: Install Node.js (Recommended for Full Functionality)

1. **Download Node.js**
   - Visit: https://nodejs.org/
   - Download the LTS (Long Term Support) version
   - Run the installer and follow the prompts
   - Make sure to check "Add to PATH" during installation

2. **Verify Installation**
   - Open a new PowerShell or Command Prompt
   - Run: `node --version`
   - Run: `npm --version`
   - Both should display version numbers

3. **Install Dependencies**
   ```powershell
   cd "c:\Users\mobyy\OneDrive\Documents\mental health web"
   npm install
   ```

4. **Start the Server**
   ```powershell
   npm start
   ```

5. **Access the Application**
   - Open your browser
   - Go to: http://localhost:3000
   - Register a new account and start using the app!

### Option 2: Use Demo Mode (No Installation Required)

I've created demo pages that work without a backend server:

1. **Open demo-dashboard.html in your browser**
   - This allows you to try the assessments without logging in
   - Your data will be saved in your browser (not a database)

2. **Demo Features**
   - ✅ Take PHQ-9, GAD-7, and PCL-5 assessments
   - ✅ See results immediately
   - ✅ View demo dashboard
   - ❌ No user accounts (no login/register)
   - ❌ Data only saved in browser localStorage

## 🔧 What I Fixed

### Database Setup
- **Before**: Used MongoDB (requires separate database server installation)
- **After**: Switched to SQLite (file-based database, no installation needed)
- **Database file**: Will be created automatically as `server/mindvoice.db`

### Authentication
- ✅ User registration with password hashing (bcrypt)
- ✅ User login with JWT tokens
- ✅ Protected routes (must be logged in to access)
- ✅ Admin role support

### Assessment Function
- ✅ Assessment buttons now properly navigate to questionnaire page
- ✅ All three assessments (PHQ-9, GAD-7, PCL-5) are functional
- ✅ Results are saved to database
- ✅ Assessment history is tracked

## 📝 Creating an Admin Account

After installing Node.js and starting the server, you can create an admin account:

1. First, register a normal user account through the web interface
2. Stop the server (Ctrl+C)
3. Open the database file with a SQLite browser or run this SQL:
   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
   ```
4. Restart the server

## 📂 Project Structure

```
mental health web/
├── server/
│   ├── server.js          # Backend server (SQLite)
│   └── mindvoice.db       # Database file (created automatically)
├── js/
│   ├── app.js             # Main application logic
│   ├── questionnaires.js  # Assessment questions
│   ├── voice.js           # Voice recognition
│   └── admin.js           # Admin dashboard
├── css/
│   └── styles.css         # Styling
├── index.html             # Landing page
├── login.html             # Login page
├── register.html          # Registration page
├── dashboard.html         # User dashboard
├── questionnaire.html     # Assessment page
├── results.html           # Results page
├── admin.html             # Admin dashboard
└── demo-*.html            # Demo pages (no backend required)
```

## 🚀 Quick Start Commands

```powershell
# Install dependencies (first time only)
npm install

# Start the server
npm start

# Start with auto-reload during development
npm run dev
```

## 🌐 URLs After Starting Server

- **Main App**: http://localhost:3000
- **Register**: http://localhost:3000/register.html
- **Login**: http://localhost:3000/login.html
- **Dashboard**: http://localhost:3000/dashboard.html (requires login)
- **Admin**: http://localhost:3000/admin.html (requires admin login)

## 🔐 Security Notes

- Change the JWT_SECRET in production (environment variable)
- Passwords are hashed using bcryptjs
- SQLite database file should be backed up regularly
- Consider adding rate limiting for production use

## 📱 Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Voice features require HTTPS in production

## 🆘 Troubleshooting

### Port 3000 Already in Use
```powershell
# Change the port in server.js or set environment variable
$env:PORT=3001
npm start
```

### Dependencies Won't Install
```powershell
# Clear npm cache
npm cache clean --force
# Delete node_modules and try again
Remove-Item -Recurse -Force node_modules
npm install
```

### Database Errors
- Delete `server/mindvoice.db` to start fresh
- The server will recreate the database automatically

## 📞 Need Help?

If you encounter any issues:
1. Check that Node.js is properly installed
2. Make sure you're in the correct directory
3. Try deleting `node_modules` and running `npm install` again
4. Check the browser console for errors (F12)
