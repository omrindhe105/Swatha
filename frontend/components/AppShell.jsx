'use client';

import Sidebar from './Sidebar';

export default function AppShell({ children }) {
  return (
    <div className="flex min-h-screen bg-calm-soft">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6">
        {children}
      </main>
    </div>
  );
}