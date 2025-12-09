// src/firebase.js - No changes needed if you have this already
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAHM1JKcPN84KphGm7sUL20bcF5yizWDks",
  authDomain: "first-project-4b0f9.firebaseapp.com",
  projectId: "first-project-4b0f9",
  storageBucket: "first-project-4b0f9.firebasestorage.app",
  messagingSenderId: "465797684792",
  appId: "1:465797684792:web:c6eba69fae7911b58690cd",
  measurementId: "G-TCRY4C4438"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
