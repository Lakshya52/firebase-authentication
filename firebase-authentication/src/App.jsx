// src/App.jsx
import { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Login from './components/Login';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={() => {}} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="text-center max-w-md w-full">
        <div className="bg-white p-12 rounded-3xl shadow-2xl">
          <h1 className="text-4xl font-bold text-green-600 mb-6">✅ Login Success!</h1>
          <p className="text-xl text-gray-700 mb-8">Welcome <strong>{user.email}</strong></p>
          <button
            onClick={() => auth.signOut()}
            className="bg-red-500 hover:bg-red-600 text-white py-3 px-8 rounded-xl font-semibold text-lg transform hover:scale-105 transition-all"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
