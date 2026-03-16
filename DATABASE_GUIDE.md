# 📊 Database Documentation

## Overview

Your MindVoice app uses **SQLite** - a lightweight, file-based database that requires no installation or setup. The database file (`mindvoice.db`) is created automatically when you start the server.

## ✅ Database Already Set Up!

**Good news**: I've already created the database structure in your `server/server.js` file. It includes:

- ✅ **Users table** - Stores user accounts with encrypted passwords
- ✅ **Assessments table** - Stores all assessment results
- ✅ **Automatic creation** - Database file created when server starts
- ✅ **Security** - Passwords are hashed with bcrypt (10 rounds)
- ✅ **Indexes** - Optimized for fast queries

## 📁 Database Location

```
c:\Users\mobyy\OneDrive\Documents\mental health web\server\mindvoice.db
```

**Note**: This file doesn't exist yet because you haven't started the server. It will be created automatically when you run `npm start`.

## 📋 Database Schema

### **USERS Table**

Stores all user account information.

| Column | Type | Description |
|--------|------|-------------|
| `id` | INTEGER | Primary key, auto-increments |
| `fullName` | TEXT | User's full name |
| `email` | TEXT | Email address (unique, required) |
| `password` | TEXT | Hashed password (bcrypt) |
| `role` | TEXT | Either 'user' or 'admin' |
| `createdAt` | DATETIME | Account creation timestamp |
| `lastActivity` | DATETIME | Last login/activity time |

**Constraints**:
- Email must be unique
- Role must be either 'user' or 'admin'
- Password is never stored in plain text (always hashed)

**Example Data**:
```sql
id: 1
fullName: "John Doe"
email: "john@example.com"
password: "$2a$10$..." (hashed)
role: "user"
createdAt: "2024-12-11 10:30:00"
lastActivity: "2024-12-11 10:35:00"
```

---

### **ASSESSMENTS Table**

Stores all completed assessment questionnaires.

| Column | Type | Description |
|--------|------|-------------|
| `id` | INTEGER | Primary key, auto-increments |
| `userId` | INTEGER | Foreign key to users.id |
| `questionnaireId` | TEXT | Assessment ID (phq9, gad7, pcl5) |
| `type` | TEXT | Assessment name |
| `score` | INTEGER | Total score achieved |
| `maxScore` | INTEGER | Maximum possible score |
| `severity` | TEXT | Severity level |
| `level` | TEXT | Clinical level |
| `answers` | TEXT | JSON array of answers |
| `completedAt` | DATETIME | When assessment was completed |
| `adminMessage` | TEXT | Message from admin (optional) |
| `adminMessageSentBy` | INTEGER | Admin user ID who sent message |
| `adminMessageSentAt` | DATETIME | When message was sent |

**Constraints**:
- userId must reference a valid user
- adminMessageSentBy must reference a valid user (if set)

**Example Data**:
```sql
id: 1
userId: 1
questionnaireId: "phq9"
type: "PHQ-9 - Depression"
score: 12
maxScore: 27
severity: "moderate"
level: "Moderate Depression"
answers: '[{"questionId":1,"value":2},{"questionId":2,"value":1}...]'
completedAt: "2024-12-11 10:40:00"
adminMessage: null
adminMessageSentBy: null
adminMessageSentAt: null
```

---

## 🔍 Indexes

For faster database queries, I've added indexes on:

- `assessments.userId` - Quick lookup of user's assessments
- `assessments.severity` - Fast filtering by severity level

## 🔐 Security Features

### Password Hashing
```javascript
// Passwords are NEVER stored as plain text
// Example: "password123" becomes:
"$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
```

**Process**:
1. User enters password
2. bcrypt hashes it with salt (10 rounds)
3. Only hash is stored in database
4. Login compares hash, not plain text

### SQL Injection Protection

All database queries use **prepared statements**:

```javascript
// ✅ SAFE - Uses prepared statement
db.prepare('SELECT * FROM users WHERE email = ?').get(email);

// ❌ UNSAFE - Don't do this
db.exec(`SELECT * FROM users WHERE email = '${email}'`);
```

## 🛠️ How to Create the Database

### Option 1: Automatic (Recommended)

Just start the server - database is created automatically:

```bash
npm start
```

The database file will appear at `server/mindvoice.db`

### Option 2: Manual Creation (Advanced)

Run the database creation script:

```bash
node create-database.js
```

This will:
- Create the database file
- Create both tables
- Create demo users (optional)
- Show you the database contents

**Demo Users Created**:
- Regular User: `user@example.com` / `password123`
- Admin User: `admin@example.com` / `admin123`

## 📊 Viewing Database Contents

You can view and edit the database using:

### **DB Browser for SQLite** (Recommended)

1. Download: https://sqlitebrowser.org/
2. Install and open it
3. Click "Open Database"
4. Navigate to: `server/mindvoice.db`
5. Browse tables, view data, run queries

### **VS Code Extension**

1. Install "SQLite Viewer" extension
2. Open `server/mindvoice.db`
3. View tables in VS Code

### **Command Line**

```bash
# Install sqlite3 command-line tool
# Then:
sqlite3 server/mindvoice.db

# In the SQLite prompt:
.tables                    # List all tables
.schema users             # Show users table structure
SELECT * FROM users;      # View all users
SELECT * FROM assessments; # View all assessments
.quit                     # Exit
```

## 📝 Common Database Operations

### Create a User

```javascript
const hashedPassword = await bcrypt.hash('password', 10);
db.prepare(`
    INSERT INTO users (fullName, email, password, role)
    VALUES (?, ?, ?, ?)
`).run('John Doe', 'john@example.com', hashedPassword, 'user');
```

### Find User by Email

```javascript
const user = db.prepare('SELECT * FROM users WHERE email = ?').get('john@example.com');
```

### Save Assessment

```javascript
db.prepare(`
    INSERT INTO assessments (userId, questionnaireId, type, score, maxScore, severity, level, answers)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`).run(1, 'phq9', 'PHQ-9', 12, 27, 'moderate', 'Moderate', JSON.stringify(answers));
```

### Get User's Assessments

```javascript
const assessments = db.prepare(`
    SELECT * FROM assessments 
    WHERE userId = ? 
    ORDER BY completedAt DESC
`).all(1);
```

### Make User an Admin

```javascript
db.prepare('UPDATE users SET role = ? WHERE email = ?').run('admin', 'john@example.com');
```

## 🔄 Database Migrations

If you need to change the database structure in the future:

1. **Backup first**: Copy `mindvoice.db` to a safe location
2. **Add new columns**:
   ```javascript
   db.exec('ALTER TABLE users ADD COLUMN phoneNumber TEXT');
   ```
3. **Create new tables**: Add to server.js startup code

## 🗑️ Resetting the Database

To start fresh (delete all data):

```bash
# Stop the server first (Ctrl+C)
# Then delete the database file:
del server\mindvoice.db

# Restart the server
npm start

# Database will be recreated empty
```

## 📈 Database Statistics

Once your app is running, you can check stats:

### Via SQL
```sql
SELECT COUNT(*) as user_count FROM users;
SELECT COUNT(*) as assessment_count FROM assessments;
SELECT severity, COUNT(*) as count FROM assessments GROUP BY severity;
```

### Via Admin Dashboard
- Login as admin
- View statistics on Overview tab
- See total users, assessments, high-priority cases

## 🔧 Troubleshooting

### "Database is locked"
- Close any programs accessing the database
- Only one program can write at a time
- Check for `mindvoice.db-journal` files

### "No such table: users"
- Database not properly initialized
- Run `node create-database.js`
- Or restart the server

### "UNIQUE constraint failed: users.email"
- Email already exists in database
- Choose different email
- Or delete existing user

### Database file too large
- SQLite databases grow over time
- Run `VACUUM;` to compact
- Or export data and recreate database

## 📚 Additional Resources

- **SQLite Documentation**: https://www.sqlite.org/docs.html
- **Better-sqlite3**: https://github.com/WiseLibs/better-sqlite3
- **bcrypt**: https://github.com/kelektiv/node.bcrypt.js

## ✅ Summary

Your database is **ready to use**! It includes:

✅ Complete schema for users and assessments
✅ Security features (password hashing, prepared statements)
✅ Automatic creation when server starts
✅ Demo user creation script
✅ Easy to view and manage

**To use it**:
1. Install Node.js (if you haven't)
2. Run `npm install`
3. Run `npm start`
4. Database created automatically at `server/mindvoice.db`

That's it! Your database is all set up and ready to store user accounts and assessment results securely.
