'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, Mail, Lock, User, LayoutDashboard, ShieldAlert, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { UserRole } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const { login, setRole } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    login(email, 'user');
    router.push('/profile');
  };

  const handleQuickDemoLogin = (role: UserRole) => {
    setRole(role);
    if (role === 'admin') router.push('/admin');
    else if (role === 'organizer') router.push('/organizer');
    else router.push('/profile');
  };

  return (
    <div className="max-w-md mx-auto py-12 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 p-0.5 mx-auto shadow-xl">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-indigo-400" />
          </div>
        </div>
        <h1 className="text-2xl font-black text-white">Welcome Back to Evently</h1>
        <p className="text-xs text-slate-400">Sign in to manage your tickets, events, and bookings</p>
      </div>

      {/* Quick Role Preset Buttons */}
      <div className="p-4 rounded-2xl glass-card border border-indigo-500/30 space-y-2">
        <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider block text-center">
          Instant 1-Click Demo Logins
        </span>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => handleQuickDemoLogin('user')}
            className="p-2 rounded-xl bg-slate-900 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-500/40 text-center transition-colors group"
          >
            <User className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
            <p className="text-[10px] font-bold text-white">Attendee</p>
          </button>

          <button
            onClick={() => handleQuickDemoLogin('organizer')}
            className="p-2 rounded-xl bg-slate-900 hover:bg-amber-950/40 border border-slate-800 hover:border-amber-500/40 text-center transition-colors group"
          >
            <LayoutDashboard className="w-4 h-4 text-amber-400 mx-auto mb-1" />
            <p className="text-[10px] font-bold text-white">Organizer</p>
          </button>

          <button
            onClick={() => handleQuickDemoLogin('admin')}
            className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/40 text-center transition-colors group"
          >
            <ShieldAlert className="w-4 h-4 text-rose-400 mx-auto mb-1" />
            <p className="text-[10px] font-bold text-white">Admin</p>
          </button>
        </div>
      </div>

      <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-6">
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@evently.io"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-300">Password</label>
              <a href="#" onClick={(e) => { e.preventDefault(); alert('Password reset link sent to email!'); }} className="text-[11px] text-indigo-400 hover:underline">Forgot password?</a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 shadow-lg shadow-indigo-500/20"
          >
            <span>Sign In</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2 border-t border-slate-800 text-xs text-slate-400">
          Don't have an account?{' '}
          <Link href="/signup" className="text-indigo-400 font-bold hover:underline">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
