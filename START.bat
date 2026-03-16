@echo off
echo ================================
echo   MindVoice Mental Health App
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and run the installer.
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if dependencies are installed
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    npm install
    echo.
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install dependencies!
        pause
        exit /b 1
    )
    echo [OK] Dependencies installed successfully
    echo.
)

REM Ask if user wants to create demo database
if not exist "server\mindvoice.db" (
    echo ================================
    echo   Database Setup
    echo ================================
    echo.
    echo No database found. Would you like to:
    echo.
    echo 1. Create database with DEMO USERS
    echo    (Email: user@example.com / Password: password123)
    echo    (Admin: admin@example.com / Password: admin123)
    echo.
    echo 2. Create EMPTY database
    echo    (You'll need to register through the website)
    echo.
    echo 3. Skip and let server create it automatically
    echo.
    choice /C 123 /N /M "Choose option (1, 2, or 3): "
    
    if ERRORLEVEL 3 goto skipdb
    if ERRORLEVEL 2 goto emptydb
    if ERRORLEVEL 1 goto demodb
    
    :demodb
    echo.
    echo [INFO] Creating database with demo users...
    node create-database.js
    echo.
    pause
    goto startserver
    
    :emptydb
    echo.
    echo [INFO] Creating empty database...
    node -e "const Database = require('better-sqlite3'); const db = new Database('server/mindvoice.db'); db.exec('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, fullName TEXT, email TEXT UNIQUE NOT NULL, password TEXT NOT NULL, role TEXT DEFAULT \"user\", createdAt DATETIME DEFAULT CURRENT_TIMESTAMP, lastActivity DATETIME); CREATE TABLE IF NOT EXISTS assessments (id INTEGER PRIMARY KEY AUTOINCREMENT, userId INTEGER NOT NULL, questionnaireId TEXT NOT NULL, type TEXT NOT NULL, score INTEGER NOT NULL, maxScore INTEGER NOT NULL, severity TEXT NOT NULL, level TEXT NOT NULL, answers TEXT NOT NULL, completedAt DATETIME DEFAULT CURRENT_TIMESTAMP, adminMessage TEXT, adminMessageSentBy INTEGER, adminMessageSentAt DATETIME);'); db.close(); console.log('Database created!');"
    echo.
    goto startserver
    
    :skipdb
    echo.
    echo [INFO] Server will create database automatically on first run.
    echo.
)

:startserver
REM Start the server
echo ================================
echo   Starting Server...
echo ================================
echo.
echo Open your browser and go to:
echo.
echo     http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ================================
echo.

npm start
