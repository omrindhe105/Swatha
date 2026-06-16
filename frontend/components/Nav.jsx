'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HeartPulse } from 'lucide-react';
import { getProfile, logout } from '../lib/api';

export default function Nav() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const profile = await getProfile();
        setUser(profile);
      } catch {
        setUser(null);
      }
    }

    loadUser();
  }, []);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="sticky top-0 z-20 border-b border-white/60 bg-white/55 px-4 py-3 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-calm-deep"
        >
          <span className="rounded-2xl bg-calm-mint p-2">
            <HeartPulse size={22} />
          </span>
          <span>Swastha</span>
        </Link>

        <div className="flex items-center gap-4 text-sm font-medium">
          {user?.role === 'patient' && (
            <Link
              href="/therapists"
              className="text-calm-deep hover:text-calm-teal"
            >
              Therapists
            </Link>
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="rounded-full bg-calm-deep px-4 py-2 text-white"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-calm-teal px-4 py-2 text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}