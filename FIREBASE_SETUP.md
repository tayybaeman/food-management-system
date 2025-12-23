# Firebase Setup Guide

Complete guide to setup Firebase for this Food Management System.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `food-management-system`
4. Enable/Disable Google Analytics (optional)
5. Click "Create Project"

## Step 2: Setup Firebase Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Go to "Sign-in method" tab
4. Enable **Email/Password** authentication
5. Click "Save"

## Step 3: Setup Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create Database"
3. Select **"Start in test mode"** (for development)
4. Choose a location (closest to your users)
5. Click "Enable"

### Firestore Collections Structure

The app will automatically create these collections:

```
food-management-system/
├── orders/
│   ├── {orderId}/
│   │   ├── userId: string
│   │   ├── userEmail: string
│   │   ├── items: array
│   │   ├── totalAmount: number
│   │   ├── status: string
│   │   └── createdAt: timestamp
│
├── feedback/
│   ├── {feedbackId}/
│   │   ├── name: string
│   │   ├── rating: number
│   │   ├── comment: string
│   │   ├── userEmail: string
│   │   ├── userId: string
│   │   └── createdAt: timestamp
│
└── contacts/
    ├── {contactId}/
    │   ├── name: string
    │   ├── email: string
    │   ├── message: string
    │   └── createdAt: timestamp
```

## Step 4: Security Rules (Important!)

### For Development (Test Mode):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### For Production (Secure):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Orders - Only authenticated users can read/write their own orders
    match /orders/{orderId} {
      allow read: if request.auth != null && 
                     request.auth.uid == resource.data.userId;
      allow write: if request.auth != null;
    }
    
    // Feedback - Anyone can write, only authenticated users can read
    match /feedback/{feedbackId} {
      allow read: if request.auth != null;
      allow write: if true;
    }
    
    // Contacts - Anyone can write, only admins can read
    match /contacts/{contactId} {
      allow read: if request.auth != null;
      allow write: if true;
    }
  }
}
```

## Step 5: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the **Web** icon (`</>`)
4. Register your app with a nickname: `Food Management Web`
5. Copy the `firebaseConfig` object

It will look like this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

## Step 6: Configure Your React App

1. Open `src/firebase/config.js`
2. Replace the placeholder values with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "YOUR_ACTUAL_AUTH_DOMAIN",
  projectId: "YOUR_ACTUAL_PROJECT_ID",
  storageBucket: "YOUR_ACTUAL_STORAGE_BUCKET",
  messagingSenderId: "YOUR_ACTUAL_SENDER_ID",
  appId: "YOUR_ACTUAL_APP_ID"
};
```

## Step 7: Test the Connection

1. Start your app: `npm start`
2. Try to sign up with a new account
3. Check Firebase Console > Authentication > Users
4. You should see the new user listed

## Step 8: Optional - Setup Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   firebase init hosting
   ```
   - Choose your Firebase project
   - Set public directory: `build`
   - Configure as single-page app: `Yes`
   - Setup automatic builds: `No`

4. Build and deploy:
   ```bash
   npm run build
   firebase deploy
   ```

## Environment Variables (Optional but Recommended)

Create `.env` file in root:
```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

Then update `src/firebase/config.js`:
```javascript
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};
```

## Troubleshooting

### "Firebase: Error (auth/invalid-api-key)"
- Check if your API key is correct in config.js
- Make sure there are no extra spaces

### "Missing or insufficient permissions"
- Update Firestore Security Rules
- Make sure user is authenticated

### "Firebase: Error (auth/network-request-failed)"
- Check your internet connection
- Verify Firebase project is active

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Auth Guide](https://firebase.google.com/docs/auth/web/start)
- [Firestore Guide](https://firebase.google.com/docs/firestore/quickstart)

## Support

If you face any issues:
1. Check Firebase Console for error logs
2. Verify all configuration steps
3. Check browser console for errors
