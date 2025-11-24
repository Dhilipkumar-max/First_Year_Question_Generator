# QPGS Setup Guide

## Quick Start

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Enable **Realtime Database**
5. Enable **Storage**
6. Copy your Firebase config

### 2. Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_DATABASE_URL=your_database_url
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### 3. Firebase Database Rules

Set these rules in Firebase Realtime Database:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    },
    "questions": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "generated_papers": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "departments": {
      ".read": "auth != null",
      ".write": "root.child('users').child(auth.uid).child('role').val() === 'admin'"
    },
    "subjects": {
      ".read": "auth != null",
      ".write": "root.child('users').child(auth.uid).child('role').val() === 'admin'"
    }
  }
}
```

### 4. Create First User

In Firebase Console → Authentication → Add User manually:
- Email: admin@qpgs.com
- Password: admin123

Then in Realtime Database, add:
```json
{
  "users": {
    "USER_UID_HERE": {
      "name": "Admin",
      "email": "admin@qpgs.com",
      "role": "admin"
    }
  }
}
```

### 5. Run the App

```bash
npm start
```

## Features Implemented

✅ Login with role detection (Teacher/Admin)
✅ Teacher Dashboard
✅ Admin Dashboard
✅ Add Question with voice input
✅ Question Bank management
✅ Random Paper Generator
✅ Firebase integration
✅ Voice-to-text support

## Next Steps

- Upload PDF/Excel parsing
- PDF export functionality
- Department/Subject management
- Analytics dashboard
- Answer key generation
