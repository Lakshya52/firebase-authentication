# Firebase Auth React App 🚀

Complete authentication system with **Google**, **Email/Password**, and **Phone OTP** using Firebase in Vite + React + TailwindCSS.

## ✨ Features
- ✅ Google OAuth (One-click login)
- ✅ Email/Password (Sign up & Login)
- ✅ Phone OTP Verification (+91 numbers)
- ✅ Responsive TailwindCSS design
- ✅ Real-time auth state management

## 📋 Prerequisites
- Node.js
- Google account (for Firebase)
- Firebase project (free tier)

## 🚀 Step-by-Step Setup

### Step 1: Create Vite React Project
npm create vite@latest firebase-auth-app -- --template react
cd firebase-auth-app
npm install

text

### Step 2: Install TailwindCSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

text

**Update `tailwind.config.js`:**
/** @type {import('tailwindcss').Config} /
export default {
content: [
"./index.html",
"./src/**/.{js,ts,jsx,tsx}",
],
theme: {
extend: {},
},
plugins: [],
}

text

**Replace `src/index.css`:**
@tailwind base;
@tailwind components;
@tailwind utilities;

text

### Step 3: Install Firebase
npm install firebase

text

### Step 4: Create Firebase Project
1. Go to [firebase.google.com](https://firebase.google.com)
2. Click **"Create a project"** → Name: `firebase-auth-app`
3. **Disable Google Analytics** (optional) → **Create project**
4. Click **Web icon** `</>` → App nickname: `Web App` → **Register app**
5. **Copy `firebaseConfig` object**

### Step 5: Enable Authentication Providers
Firebase Console → **Authentication** → **Get started**:
- **Google**: Enable → Select Email project
- **Email/Password**: Enable
- **Phone**: Enable (add testing phone numbers in console)

### Step 6: Project File Structure
src/
├── firebase.js # Firebase config
├── components/
│ └── Login.jsx # Multi-provider login
├── App.jsx # Main app
├── index.css # Tailwind
└── main.jsx # Entry point

text

### Step 7: Create Firebase Config
**`src/firebase.js`:**
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
// PASTE YOUR CONFIG HERE FROM STEP 4
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

text

### Step 8: Create Login Component
**`src/components/Login.jsx`:** (Copy full code from previous response)

### Step 9: Update App.jsx
**`src/App.jsx`:** (Copy full code from previous response)

### Step 10: Run Project
npm run dev

text

## 🧪 Test All Auth Methods

| Method | Test Credentials | Expected Result |
|--------|------------------|-----------------|
| **Google** | Click "Continue with Google" | Popup → Success screen |
| **Email** | `test@example.com` / `password123` | Login → Success screen |
| **Phone** | `+919876543210` | Send OTP → Enter 6-digit code |

## 📱 Responsive Screenshots
- [Login Screen](screenshots/login.png)
- [Success Screen](screenshots/success.png)

## 🔒 Security Rules (Production)
// Firestore Rules (for later)
rules_version = '2';
service cloud.firestore {
match /databases/{database}/documents {
match /contacts/{document} {
allow read, write: if request.auth != null;
}
}
}

text

## 🚀 Next Steps
1. **Add Contact Form** (Firestore)
2. **Deploy to Firebase Hosting**
3. **Add Email Notifications** (Functions)
4. **Phone Auth Production** (reCAPTCHA)

## 🐛 Troubleshooting
- **"Auth domain not authorized"**: Add `localhost` to Authorized domains
- **"Phone auth failed"**: Add test phone in Firebase Console → Phone → Phone numbers for testing
- **"Module not found"**: Run `npm install firebase`

## 📄 License
MIT - Free to use & modify