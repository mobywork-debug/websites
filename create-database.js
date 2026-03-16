/**
 * Database Initialization Script
 * Creates the SQLite database with users and assessments tables
 * Run this with: node create-database.js
 */

const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

console.log('====================================');
console.log('  MindVoice Database Setup');
console.log('====================================\n');

// Create database
const dbPath = path.join(__dirname, 'server', 'mindvoice.db');
console.log(`Creating database at: ${dbPath}\n`);

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

// Create Users table
console.log('Creating USERS table...');
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fullName TEXT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'user' CHECK(role IN ('user', 'admin')),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        lastActivity DATETIME
    );
`);
console.log('✓ USERS table created');

// Create Assessments table
console.log('Creating ASSESSMENTS table...');
db.exec(`
    CREATE TABLE IF NOT EXISTS assessments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER NOT NULL,
        questionnaireId TEXT NOT NULL,
        type TEXT NOT NULL,
        score INTEGER NOT NULL,
        maxScore INTEGER NOT NULL,
        severity TEXT NOT NULL,
        level TEXT NOT NULL,
        answers TEXT NOT NULL,
        completedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        adminMessage TEXT,
        adminMessageSentBy INTEGER,
        adminMessageSentAt DATETIME,
        FOREIGN KEY (userId) REFERENCES users(id),
        FOREIGN KEY (adminMessageSentBy) REFERENCES users(id)
    );
`);
console.log('✓ ASSESSMENTS table created');

// Create indexes
console.log('Creating indexes...');
db.exec(`
    CREATE INDEX IF NOT EXISTS idx_assessments_userId ON assessments(userId);
    CREATE INDEX IF NOT EXISTS idx_assessments_severity ON assessments(severity);
`);
console.log('✓ Indexes created');

// Check if we should create demo users
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;

if (userCount === 0) {
    console.log('\nNo users found. Creating demo users...\n');

    // Create demo regular user
    const userPassword = bcrypt.hashSync('password123', 10);
    db.prepare(`
        INSERT INTO users (fullName, email, password, role, lastActivity)
        VALUES (?, ?, ?, ?, datetime('now'))
    `).run('Demo User', 'user@example.com', userPassword, 'user');
    console.log('✓ Created demo user:');
    console.log('   Email: user@example.com');
    console.log('   Password: password123');

    // Create demo admin user
    const adminPassword = bcrypt.hashSync('admin123', 10);
    db.prepare(`
        INSERT INTO users (fullName, email, password, role, lastActivity)
        VALUES (?, ?, ?, ?, datetime('now'))
    `).run('Admin User', 'admin@example.com', adminPassword, 'admin');
    console.log('✓ Created demo admin:');
    console.log('   Email: admin@example.com');
    console.log('   Password: admin123');
} else {
    console.log(`\n✓ Database already contains ${userCount} user(s)`);
}

// Display database info
console.log('\n====================================');
console.log('  Database Summary');
console.log('====================================\n');

const users = db.prepare('SELECT id, fullName, email, role, createdAt FROM users').all();
console.log('USERS TABLE:');
console.log('┌────┬───────────────┬─────────────────────┬────────┐');
console.log('│ ID │ Name          │ Email               │ Role   │');
console.log('├────┼───────────────┼─────────────────────┼────────┤');
users.forEach(user => {
    const id = String(user.id).padEnd(2);
    const name = String(user.fullName || 'N/A').padEnd(13);
    const email = String(user.email).padEnd(19);
    const role = String(user.role).padEnd(6);
    console.log(`│ ${id} │ ${name} │ ${email} │ ${role} │`);
});
console.log('└────┴───────────────┴─────────────────────┴────────┘\n');

const assessmentCount = db.prepare('SELECT COUNT(*) as count FROM assessments').get().count;
console.log(`ASSESSMENTS TABLE: ${assessmentCount} assessment(s)\n`);

console.log('====================================');
console.log('  Database Setup Complete! ✓');
console.log('====================================\n');

console.log('Database location: ' + dbPath);
console.log('\nYou can now:');
console.log('1. Start the server: npm start');
console.log('2. Open http://localhost:3000');
console.log('3. Login with the demo credentials above');
console.log('   OR register a new account\n');

db.close();
