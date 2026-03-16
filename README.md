# MindVoice - Mental Health Assessment Platform

A modern, voice-enabled web application for conducting mental health assessments through conversational questionnaires. Built with empathy and clinical accuracy in mind.

## 🎯 Features

### Voice-Guided Assessments
- **Natural Conversation**: Speak your answers naturally using voice recognition
- **Empathetic Phrasing**: Questions are conversationally worded to reduce discomfort
- **Multiple Input Methods**: Use voice OR click options manually
- **Safety Protocols**: Built-in crisis detection and resource provision

### Three Clinical Questionnaires

1. **PHQ-9 (Patient Health Questionnaire)**
   - 9 questions about depression symptoms
   - Score range: 0-27
   - Timeframe: Past 2 weeks
   
2. **GAD-7 (Generalized Anxiety Disorder)**
   - 7 questions about anxiety symptoms
   - Score range: 0-21
   - Timeframe: Past 2 weeks

3. **PCL-5 (PTSD Checklist)**
   - 20 questions about PTSD symptoms
   - Score range: 0-80
   - Timeframe: Past month, related to specific traumatic event

### User Features
- ✅ Secure authentication with JWT tokens
- ✅ Personal assessment history tracking
- ✅ Detailed results with severity levels
- ✅ Evidence-based treatment recommendations
- ✅ Crisis resources prominently displayed
- ✅ Dark/Light mode toggle
- ✅ Fully responsive design

### Admin Dashboard
- 📊 Overview statistics (total users, assessments, high-priority cases)
- 👥 User management and detailed views
- 📋 All assessments with filtering by type and severity
- 💬 Send personalized messages and recommendations to users
- 🚨 Priority alerts for severe/critical scores

## 🏗️ Technology Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Modern design with glassmorphism and animations
- **JavaScript (ES6+)** - Interactive functionality
- **Web Speech API** - Voice recognition and synthesis

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite** - Lightweight file-based database
- **better-sqlite3** - Fast SQLite3 bindings for Node.js
- **JWT** - Authentication
- **bcrypt** - Password hashing

## 🚀 Getting Started

### ⚡ QUICK START (Recommended)

**📖 For detailed step-by-step instructions, see [QUICK_START.md](QUICK_START.md)**

1. Install Node.js from https://nodejs.org/ (LTS version)
2. Double-click `START.bat` in this folder
3. Open http://localhost:3000 in your browser
4. Create an account and start!

### Prerequisites
- Node.js (v14 or higher) - **[Required]**
- Modern web browser (Chrome, Edge, or Safari recommended for voice features)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "c:\Users\mobyy\OneDrive\Documents\mental health web"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   
   Option A: Local MongoDB
   - Install MongoDB locally
   - Default connection: `mongodb://localhost:27017/mindvoice`
   
   Option B: MongoDB Atlas (Cloud)
   - Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
   - Get your connection string
   - Set environment variable: `MONGODB_URI=your-connection-string`

4. **Configure Environment Variables** (Optional)
   
   Create a `.env` file in the root directory:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/mindvoice
   JWT_SECRET=your-secret-key-here
   ```

5. **Start the server**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

6. **Access the application**
   
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## 📖 User Guide

### For Users

1. **Create Account**
   - Click "Get Started" or "Register"
   - Fill in your details
   - Agree to terms and create account

2. **Select Assessment**
   - From dashboard, choose PHQ-9, GAD-7, or PCL-5
   - Read the description and click "Start Voice Assessment"

3. **Complete Assessment**
   - **Voice Method**: Click the microphone and speak your answer
   - **Manual Method**: Click the answer option that applies
   - Click "Repeat Question" if you need to hear it again
   - Navigate with Previous/Next buttons

4. **View Results**
   - See your score and severity level
   - Read the interpretation
   - Review treatment recommendations
   - Access crisis resources if needed

5. **Track Progress**
   - All assessments are saved to your history
   - View past results anytime from dashboard

### For Administrators

1. **Login as Admin**
   - Use admin credentials to login
   - You'll be redirected to the admin dashboard

2. **Overview Tab**
   - View key statistics
   - See high-priority assessments requiring attention
   - Quick access to send messages

3. **Users Tab**
   - View all registered users
   - Search by name or email
   - View user details and assessment history

4. **Assessments Tab**
   - View all assessments across all users
   - Filter by type (PHQ-9, GAD-7, PCL-5)
   - Filter by severity level
   - Review individual assessments

5. **Send Messages**
   - Click "Send Message" on any assessment
   - Write personalized recommendations
   - Message appears on user's results page

## 🎨 Design Features

- **Modern Glassmorphism UI**: Semi-transparent cards with backdrop blur
- **Smooth Animations**: Micro-animations for enhanced UX
- **Gradient Accents**: Vibrant color gradients throughout
- **Dark Mode**: Full dark theme support with system preference detection
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Accessibility**: Semantic HTML, proper ARIA labels, keyboard navigation

## 🔐 Security

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens for stateless authentication
- Input validation and sanitization
- CORS enabled for API security
- Secure HTTP headers
- No plain-text password storage

## 📊 Database Schema

### Users Collection
```javascript
{
  fullName: String,
  email: String (unique),
  password: String (hashed),
  role: String ('user' | 'admin'),
  createdAt: Date,
  lastActivity: Date
}
```

### Assessments Collection
```javascript
{
  userId: ObjectId (ref: User),
  questionnaireId: String,
  type: String,
  score: Number,
  maxScore: Number,
  severity: String,
  level: String,
  answers: [{ questionId: Number, value: Number }],
  completedAt: Date,
  adminMessage: {
    message: String,
    sentBy: ObjectId (ref: User),
    sentAt: Date
  }
}
```

## 🧪 Testing Voice Features

### Voice Recognition Requirements
- **Browser**: Chrome, Edge, or Safari
- **Microphone**: Working microphone with permissions granted
- **Language**: Set to English (US)

### Voice Testing Tips
1. Click the microphone button
2. Wait for "Listening..." status
3. Speak clearly: "Not at all", "Several days", "More than half the days", or "Nearly every day"
4. Your answer will be highlighted automatically
5. If not recognized, use manual selection

### Common Voice Phrases
- PHQ-9/GAD-7: "not at all", "several days", "more than half", "nearly every day"
- PCL-5: "not at all", "a little bit", "moderately", "quite a bit", "extremely"
- Numbers also work: "zero", "one", "two", "three", "four"

## 🆘 Crisis Resources

The platform prominently displays crisis resources:
- **988 Suicide & Crisis Lifeline**: Call or text 988
- **Crisis Text Line**: Text HOME to 741741
- **Emergency Services**: Call 911

These are shown:
- On every page footer
- On dashboard for all users
- Automatically when severe scores detected
- In safety crisis protocol during assessment

## 🛠️ Development

### Project Structure
```
mental health web/
├── index.html              # Landing page
├── login.html              # Login page
├── register.html           # Registration page
├── dashboard.html          # User dashboard
├── questionnaire.html      # Assessment interface
├── results.html            # Results display
├── admin.html              # Admin dashboard
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   ├── app.js              # Main app logic
│   ├── questionnaires.js   # Questionnaire data
│   ├── voice.js            # Voice handler
│   └── admin.js            # Admin functionality
├── server/
│   └── server.js           # Backend server
├── package.json            # Dependencies
└── README.md              # This file
```

### Adding New Questionnaires

1. **Add to questionnaires.js**:
   ```javascript
   questionnaires['new-id'] = {
     id: 'new-id',
     name: 'Short Name',
     fullName: 'Full Questionnaire Name',
     // ... rest of config
   };
   ```

2. **Update dashboard.html** with new assessment card

3. **Test voice recognition** with new answer options

### Creating Admin Users

Currently, you can create an admin user by directly modifying the database:

```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
);
```

## 📝 License

This project is licensed under the MIT License.

## ⚠️ Disclaimer

**IMPORTANT**: This application is a screening tool and NOT a diagnostic instrument. The assessments provided are:

- Based on validated clinical questionnaires (PHQ-9, GAD-7, PCL-5)
- Meant for screening purposes only
- NOT a substitute for professional diagnosis
- NOT a replacement for professional mental health care

Users should consult with qualified mental health professionals for:
- Comprehensive evaluation
- Accurate diagnosis
- Personalized treatment plans
- Ongoing care and support

If you are experiencing a mental health crisis, please contact emergency services or crisis hotlines immediately.

## 🙏 Acknowledgments

- PHQ-9 developed by Drs. Robert L. Spitzer, Janet B.W. Williams, Kurt Kroenke
- GAD-7 developed by Drs. Spitzer, Williams, Kroenke, and colleagues
- PCL-5 based on DSM-5 criteria for PTSD
- Web Speech API for voice capabilities
- MongoDB, Express, Node.js communities

## 📞 Support

For technical issues or questions:
- Review this README
- Check browser console for errors
- Ensure MongoDB is running
- Verify microphone permissions
- Test in supported browsers (Chrome/Edge/Safari)

---

**Built with care for mental health awareness and support** 💙
