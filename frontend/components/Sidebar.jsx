// components/Sidebar.jsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getProfile, logout } from '../lib/api';

const menuConfig = {
  patient: [
    { name: 'Dashboard', href: '/dashboard', icon: '🏠' },
    { name: 'Find Therapists', href: '/therapists', icon: '🧑‍⚕️' },
    { name: 'My Appointments', href: '/dashboard', icon: '📅' },
    { name: 'Chat Sessions', href: '/dashboard', icon: '💬' },
    { name: 'AI Summaries', href: '/dashboard', icon: '✨' },
    { name: 'Profile', href: '/profile', icon: '👤' },
  ],
  therapist: [
    { name: 'Dashboard', href: '/dashboard', icon: '🏠' },
    { name: 'Appointments', href: '/dashboard', icon: '📅' },
    { name: 'Patient Chats', href: '/dashboard', icon: '💬' },
    { name: 'Session Summaries', href: '/dashboard', icon: '📝' },
    { name: 'Profile', href: '/profile', icon: '👤' },
    { name: 'Verification Status', href: '/profile', icon: '✅' },
  ],
  admin: [
    { name: 'Dashboard', href: '/admin/dashboard', icon: '🏠' },
    { name: 'Verify Therapists', href: '/admin/verify-therapists', icon: '✅' },
    { name: 'All Users', href: '/admin', icon: '👥' },

    { name: 'Reports / Summaries', href: '/admin/reports', icon: '📊' },
    { name: 'Profile', href: '/profile', icon: '👤' },
  ],
};

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    async function loadUser() {
      const profile = await getProfile();
      console.log(profile);
      setUser(profile);
    }

    loadUser();
  }, []);

  const role = user?.role || 'patient';
  const menuItems = menuConfig[role] || menuConfig.patient;

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <>
      <div className="flex items-center justify-between bg-calm-mint px-4 py-3 shadow-sm sm:hidden">
        <h1 className="text-xl font-black text-calm-deep">Swastha</h1>

        <button
          onClick={() => setIsOpen(true)}
          className="rounded-xl bg-white/70 px-3 py-2 text-calm-deep shadow-sm"
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 sm:hidden">
          <div
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/30"
          />

          <aside className="relative h-full w-72 bg-calm-mint p-4 shadow-xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-white/70 px-3 py-1 text-calm-deep"
            >
              ✕
            </button>

            <SidebarContent
              user={user}
              role={role}
              menuItems={menuItems}
              pathname={pathname}
              onLogout={handleLogout}
              onNavigate={() => setIsOpen(false)}
            />
          </aside>
        </div>
      )}

      <aside className="hidden h-screen w-72 shrink-0 bg-calm-mint p-5 shadow-lg sm:flex">
        <SidebarContent
          user={user}
          role={role}
          menuItems={menuItems}
          pathname={pathname}
          onLogout={handleLogout}
        />
      </aside>
    </>
  );
}

function SidebarContent({ user, role, menuItems, pathname, onLogout, onNavigate }) {
  return (
    <div className="flex h-full w-full flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-calm-deep">Swastha</h1>
        <p className="mt-1 text-sm text-calm-deep/60">
          Mental wellness platform
        </p>
      </div>

      <div className="mb-6 rounded-3xl bg-white/60 p-4 shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-calm-teal text-xl font-bold text-white">
          {user?.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>

        <div className="mt-3">
          <p className="font-bold text-calm-deep">
            {user?.name || 'Loading user...'}
          </p>

          <p className="break-all text-sm text-calm-deep/60">
            {user?.email || 'Fetching profile from API'}
          </p>

          <span className="mt-3 inline-block rounded-full bg-calm-lavender px-3 py-1 text-xs font-semibold capitalize text-calm-deep">
            {role}
          </span>
        </div>
      </div>

      <nav className="flex-1">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const active = pathname === item.href;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${active
                    ? 'bg-calm-teal text-white shadow-md'
                    : 'text-calm-deep hover:bg-white/60'
                    }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mb-4 rounded-2xl bg-white/50 p-3 text-xs leading-5 text-calm-deep/70">
        {role === 'patient' &&
          'Book therapy sessions, chat with therapists, and view AI summaries.'}
        {role === 'therapist' &&
          'Manage appointments, patient chats, and session follow-ups.'}
        {role === 'admin' &&
          'Verify therapists, manage users, and monitor platform activity.'}
      </div>

      <button
        onClick={onLogout}
        className="rounded-2xl bg-calm-deep px-4 py-3 text-sm font-bold text-white transition hover:opacity-90"
      >
        Logout
      </button>
    </div>
  );
}