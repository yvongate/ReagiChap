'use client';

import { useEffect } from 'react';

export default function BienvenuePage() {
  useEffect(() => {
    // Redirection immédiate vers l'auth LinkedIn
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://reagichap-backend.onrender.com';
    window.location.href = `${backendUrl}/auth/linkedin`;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-4xl shadow-xl animate-pulse">
            🧠
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Redirection vers LinkedIn...
        </h1>
        <p className="text-gray-600">
          Vous allez être redirigé vers l'authentification LinkedIn
        </p>
      </div>
    </div>
  );
}
