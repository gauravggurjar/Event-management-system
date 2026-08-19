'use client';

import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Lock, UserCheck } from 'lucide-react';
import { useAuth } from '@/context/auth-context';

export default function OrganizerLayout({ children }: { children: React.ReactNode }) {
  const { currentRole, setRole } = useAuth();

  if (currentRole !== 'organizer' && currentRole !== 'admin') {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto shadow-xl">
          <LayoutDashboard className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase">
            Organizer Portal Only &bull; 403 Forbidden
          </span>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Organizer Role Required</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            You are currently browsing in <strong>{currentRole.toUpperCase()}</strong> mode. The Host Portal is reserved for event creators and organizers.
          </p>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-300 dark:border-slate-800 space-y-4">
          <p className="text-xs font-bold text-slate-700 dark:text-slate-300">How to test Organizer Portal:</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setRole('organizer')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <UserCheck className="w-4 h-4" />
              <span>Switch to Organizer Mode</span>
            </button>

            <Link
              href="/login"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold"
            >
              Login as Organizer
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
