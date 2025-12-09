// src/components/Login.jsx
import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, PhoneAuthProvider, RecaptchaVerifier } from 'firebase/auth';
import { auth } from '../firebase';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);

  // Google Sign-In
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    setLoading(true);
    try {
      await signInWithPopup(auth, provider);
      onLogin?.();
    } catch (error) {
      alert('Google sign-in failed: ' + error.message);
    }
    setLoading(false);
  };

  // Email/Password
  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLogin?.();
    } catch (error) {
      alert('Email auth failed: ' + error.message);
    }
    setLoading(false);
  };

  // Phone Auth (Simplified - add recaptcha in production)
  const signInWithPhone = async () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container');
    }
    const provider = new PhoneAuthProvider(auth);
    setLoading(true);
    try {
      const confirmationResult = await provider.verifyPhoneNumber(phoneNumber, window.recaptchaVerifier);
      window.confirmationResult = confirmationResult;
      setShowOtp(true);
    } catch (error) {
      alert('Phone verification failed: ' + error.message);
    }
    setLoading(false);
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await window.confirmationResult.confirm(otp);
      onLogin?.();
    } catch (error) {
      alert('Invalid OTP: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-500 to-purple-600">
      <div className="max-w-md w-full mx-4 p-8 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-8 bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          {isSignUp ? 'Create Account' : 'Sign In'}
        </h2>

        {/* Google Button */}
        <button
          onClick={signInWithGoogle}
          disabled={loading}
          className="w-full bg-white border-2 border-gray-200 p-4 rounded-xl mb-4 flex items-center justify-center gap-3 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/></svg>
          Continue with Google
        </button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-xs uppercase text-gray-500 mb-4">
            or
          </div>
        </div>

        {/* Email Form */}
        <form onSubmit={handleEmailAuth} className="space-y-4 mb-6">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500 focus:border-transparent"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500 focus:border-transparent"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105"
          >
            {isSignUp ? 'Sign Up' : 'Login'}
          </button>
        </form>

        {/* Phone Auth */}
        {!showOtp ? (
          <div className="space-y-4">
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Phone (e.g., +919876543210)"
              className="w-full p-4 border border-gray-300 rounded-xl"
            />
            <button
              onClick={signInWithPhone}
              disabled={loading || !phoneNumber}
              className="w-full bg-green-600 text-white py-4 px-8 rounded-xl font-semibold hover:bg-green-700 transform hover:scale-105"
            >
              Send OTP
            </button>
          </div>
        ) : (
          <form onSubmit={verifyOtp} className="space-y-4">
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              className="w-full p-4 border border-gray-300 rounded-xl text-center text-2xl tracking-widest"
              maxLength="6"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-4 px-8 rounded-xl font-semibold hover:bg-green-700"
            >
              Verify OTP
            </button>
          </form>
        )}

        <p className="text-center mt-6 text-gray-600">
          {isSignUp ? 'Already have account?' : "Don't have account?"}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="ml-1 font-semibold text-blue-600 hover:text-blue-800 underline"
          >
            {isSignUp ? 'Login' : 'Sign Up'}
          </button>
        </p>

        {/* reCAPTCHA for Phone Auth */}
        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
}
