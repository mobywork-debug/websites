# Patient-Therapist Messaging System - Implementation Guide

## 🎯 **Overview**

This document describes the partially implemented messaging system between patients and therapists.

## ✅ **What's Been Implemented:**

### 1. **Patient Side (patient-support.html)**
- ✅ **Send Messages to Therapists**
  - Patients can type and send messages in the Therapist Chat section
  - Messages are saved to `localStorage` under key `therapistMessages`
  - Each message includes:
    - `id`: Unique timestamp ID
    - `patientId`: Patient's user ID
    - `patientName`: Patient's full name
    - `patientEmail`: Patient's email
    - `message`: The message content
    - `sentAt`: ISO timestamp
    - `sender`: "patient"
    - `read`: false (initially)
    - `replies`: [] (array for therapist replies)

### 2. **Therapist Side (admin.html)**
- ✅ **Messages Tab Added**
  - New "Messages" tab in therapist navigation
  - Notification badge (with pulse animation) shows unread count
  - Message cards styled with:
    - Unread messages: Red left border + highlight
    - Read messages: Blue left border
    - Hover effects for better UX

### 3. **CSS Styling**
- ✅ Notification badge styling
- ✅ Message card styling
- ✅ Pulse animation for unread indicator

## ⏳ **Still Need to Implement:**

### 1. **Load and Display Messages (Therapist Side)**

Add this function to `admin.html`:

```javascript
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('therapistMessages') || '[]');
    const container = document.getElementById('messagesList');
    
    if (messages.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: var(--spacing-2xl); color: var(--text-tertiary);">No patient messages yet</p>';
        return;
    }

    // Update unread count
    const unreadCount = messages.filter(m => !m.read).length;
    const badge = document.getElementById('unreadCount');
    if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.style.display = 'inline-block';
    } else {
        badge.style.display = 'none';
    }

    container.innerHTML = messages.map(msg => `
        <div class="message-card ${msg.read ? '' : 'unread'}" onclick="viewMessage('${msg.id}')">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--spacing-sm);">
                <div>
                    <strong>${msg.patientName}</strong>
                    <div style="color: var(--text-tertiary); font-size: var(--font-size-sm);">${msg.patientEmail}</div>
                </div>
               <span style="font-size: var(--font-size-xs); color: var(--text-tertiary);">${formatDate(msg.sentAt)}</span>
            </div>
            <p style="margin: 0; color: var(--text-secondary);">${msg.message.substring(0, 150)}${msg.message.length > 150 ? '...' : ''}</p>
            ${msg.replies.length > 0 ? `<div style="margin-top: var(--spacing-sm); font-size: var(--font-size-sm); color: var(--success);">✓ Replied</div>` : ''}
        </div>
    `).join('');
}
```

### 2. **View and Reply to Messages**

Add message detail modal:

```javascript
function viewMessage(messageId) {
    const messages = JSON.parse(localStorage.getItem('therapistMessages') || '[]');
    const message = messages.find(m => m.id === messageId);
    
    if (!message) return;

    // Mark as read
    message.read = true;
    localStorage.setItem('therapistMessages', JSON.stringify(messages));
    
    // Create modal
    const modalHTML = `
        <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); z-index: 10001; padding: 2rem; overflow-y: auto;" onclick="this.remove(); loadMessages();">
            <div style="max-width: 700px; margin: 2rem auto; background: var(--bg-primary); border-radius: var(--radius-xl); padding: var(--spacing-3xl);" onclick="event.stopPropagation()">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--spacing-xl); padding-bottom: var(--spacing-lg); border-bottom: 2px solid var(--border-color);">
                    <div>
                        <h2 style="margin: 0 0 var(--spacing-xs) 0;">Message from ${message.patientName}</h2>
                        <p style="margin: 0; color: var(--text-secondary);">${message.patientEmail} • ${formatDate(message.sentAt)}</p>
                    </div>
                    <button onclick="this.closest('div[style*=fixed]').remove(); loadMessages();" style="width: 40px; height: 40px; border-radius: var(--radius-full); border: none; background: var(--danger); color: white; cursor: pointer; font-size: 20px;">×</button>
                </div>
                
                <div style="background: var(--bg-secondary); padding: var(--spacing-xl); border-radius: var(--radius-lg); margin-bottom: var(--spacing-xl);">
                    <p style="margin: 0; line-height: 1.6;">${message.message}</p>
                </div>
                
                ${message.replies.map(reply => `
                    <div style="background: linear-gradient(135deg, hsla(330, 65%, 55%, 0.1), transparent); padding: var(--spacing-lg); border-radius: var(--radius-lg); margin-bottom: var(--spacing-md); border-left: 3px solid var(--secondary);">
                        <div style="font-size: var(--font-size-xs); color: var(--text-tertiary); margin-bottom: var(--spacing-xs);">You replied on ${formatDate(reply.sentAt)}</div>
                        <p style="margin: 0;">${reply.message}</p>
                    </div>
                `).join('')}
                
                <div style="margin-top: var(--spacing-xl);">
                    <h4 style="margin-bottom: var(--spacing-md);">Reply to Patient</h4>
                    <textarea id="replyMessage" class="form-input" rows="4" placeholder="Type your reply here..."></textarea>
                    <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-md);">
                        <button onclick="sendReply('${message.id}')" class="btn-primary">Send Reply</button>
                        <button onclick="this.closest('div[style*=fixed]').remove(); loadMessages();" class="btn-outline">Close</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}
```

### 3. **Send Reply Function**

```javascript
function sendReply(messageId) {
    const replyText = document.getElementById('replyMessage').value.trim();
    if (!replyText) {
        alert('Please type a reply message');
        return;
    }
    
    const messages = JSON.parse(localStorage.getItem('therapistMessages') || '[]');
    const message = messages.find(m => m.id === messageId);
    
    if (!message) return;
    
    // Add reply
    const reply = {
        message: replyText,
        sentAt: new Date().toISOString(),
        sender: 'therapist'
    };
    
    message.replies.push(reply);
    localStorage.setItem('therapistMessages', JSON.stringify(messages));
    
    // Save to patient's inbox
    const patientInbox = JSON.parse(localStorage.getItem(`inbox_${message.patientId}`) || '[]');
    patientInbox.unshift({
        id: Date.now().toString(),
        from: 'therapist',
        subject: 'Reply to your message',
        message: replyText,
        originalMessage: message.message,
        sentAt: new Date().toISOString(),
        read: false
    });
    localStorage.setItem(`inbox_${message.patientId}`, JSON.stringify(patientInbox));
    
    alert('Reply sent successfully!');
    document.querySelector('div[style*="position: fixed"]').remove();
    loadMessages();
}
```

### 4. **Update switchTab Function**

Add to the existing switchTab function:

```javascript
function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');

    // Show selected tab content
    document.getElementById('patientsTab').style.display = 'none';
    document.getElementById('messagesTab').style.display = 'none';  // ADD THIS LINE
    document.getElementById('appointmentsTab').style.display = 'none';
    document.getElementById('assessmentsTab').style.display = 'none';

    document.getElementById(tabName + 'Tab').style.display = 'block';
    
    // Load data for specific tabs
    if (tabName === 'messages') {  // ADD THIS BLOCK
        loadMessages();
    }
}
```

### 5. **Patient Notification System**

Add to dashboard.html header:

```html
<button class="btn-outline" onclick="window.location.href='messages.html'" style="position: relative;">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 20px; height: 20px;">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
    Messages
    <span id="inboxNotification" class="notification-badge" style="position: absolute; top: -5px; right: -5px; display: none;"></span>
</button>
```

Add JavaScript to check for new messages:

```javascript
function checkNewMessages() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;
    
    const inbox = JSON.parse(localStorage.getItem(`inbox_${user.id}`) || '[]');
    const unread = inbox.filter(m => !m.read).length;
    
    const badge = document.getElementById('inboxNotification');
    if (unread > 0) {
        badge.textContent = unread;
        badge.style.display = 'inline-block';
    }
}

// Run on page load and every 30 seconds
checkNewMessages();
setInterval(checkNewMessages, 30000);
```

### 6. **Create messages.html (Patient Inbox)**

Create a new page similar to patient-support.html but showing therapist replies:

```html
<!-- Show list of messages from therapists -->
<!-- Click to view full conversation -->
<!-- Display in email-like format -->
```

### 7. **Session Booking Request Feature**

Add to message reply interface:

```html
<button onclick="requestSession('${message.patientId}')" class="btn-secondary">
    Request Session Booking
</button>
```

```javascript
function requestSession(patientId) {
    const sessionRequests = JSON.parse(localStorage.getItem('sessionRequests') || '[]');
    sessionRequests.push({
        id: Date.now().toString(),
        patientId: patientId,
        requestedAt: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('sessionRequests', JSON.stringify(sessionRequests));
    
    // Notify patient
    const patientInbox = JSON.parse(localStorage.getItem(`inbox_${patientId}`) || '[]');
    patientInbox.unshift({
        id: Date.now().toString(),
        from: 'therapist',
        subject: 'Session Booking Request',
        message: 'Your therapist would like to book a session with you. Please check your appointments.',
        type: 'booking-request',
        sentAt: new Date().toISOString(),
        read: false
    });
    localStorage.setItem(`inbox_${patientId}`, JSON.stringify(patientInbox));
    
    alert('Session booking request sent to patient!');
}
```

## 📋 **Data Structure:**

### Therapist Messages (therapistMessages):
```json
[
  {
    "id": "1734363749123",
    "patientId": "patient123",
    "patientName": "John Smith",
    "patientEmail": "john@example.com",
    "message": "I've been feeling very anxious lately...",
    "sentAt": "2025-12-16T15:02:29.123Z",
    "sender": "patient",
    "read": false,
    "replies": [
      {
        "message": "Thank you for reaching out. Let's schedule a session...",
        "sentAt": "2025-12-16T15:30:00.000Z",
        "sender": "therapist"
      }
    ]
  }
]
```

### Patient Inbox (inbox_{patientId}):
```json
[
  {
    "id": "1734364000000",
    "from": "therapist",
    "subject": "Reply to your message",
    "message": "Thank you for reaching out...",
    "originalMessage": "I've been feeling very anxious...",
    "sentAt": "2025-12-16T15:40:00.000Z",
    "read": false
  }
]
```

## 🚀 **Next Steps:**

1. Copy the JavaScript functions above into admin.html
2. Update the loadDashboardData() function to call loadMessages()
3. Create messages.html for patient inbox
4. Add notification checking to dashboard
5. Test the full flow:
   - Patient sends message → Therapist sees in Messages tab
   - Therapist replies → Patient sees in inbox
   - Therapist requests session → Patient gets notification

## 📝 **Summary:**

**Messaging Architecture:**
- Patient → Therapist: stored in `therapistMessages`
- Therapist → Patient: stored in `inbox_{patientId}`
- Notifications: Check unread messages on page load
- Session requests: Separate localStorage key

This creates a complete messaging system without needing a backend!
