'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await fetch('/api/me', { cache: 'no-store' });
        const data = await res.json();
        setUser(data.user);
      } catch (_) {}
      setLoading(false);
    };
    loadUser();
  }, []);

  const logout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
      setUser(null);
      window.location.href = '/';
    } catch (_) {}
  };

  return (
    <nav className="bg-white/70 backdrop-blur border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">SaaSify</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {loading ? null : user ? (
              <>
                <span className="text-slate-700">Hi, {user.name}</span>
                <button onClick={logout} className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors">Logout</button>
              </>
            ) : (
              <>
                <Link href="/sign-in" className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">Sign In</Link>
                <Link href="#signup" className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}


