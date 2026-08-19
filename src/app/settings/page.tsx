'use client';

import React, { useState } from 'react';
import { Settings, Moon, Sun, Bell, Shield, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useTheme } from '@/context/theme-context';
import { useAuth } from '@/context/auth-context';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const { resetDemoData } = useAuth();

  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [marketingNotifs, setMarketingNotifs] = useState(true);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSavePreferences = () => {
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-2">
        <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
          <Settings className="w-4 h-4" /> Preferences
        </div>
        <h1 className="text-3xl font-black text-white">Platform Settings</h1>
        <p className="text-xs text-slate-300">Customize theme preferences, notification channels, and demo environment.</p>
      </div>

      <div className="space-y-6">
        {/* Appearance Settings */}
        <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            {theme === 'dark' ? <Moon className="w-5 h-5 text-amber-400" /> : <Sun className="w-5 h-5 text-indigo-400" />}
            Appearance & Theme
          </h3>
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div>
              <p className="text-sm font-bold text-white">Active Theme Mode</p>
              <p className="text-xs text-slate-400">Currently using {theme === 'dark' ? 'Dark SaaS Mode' : 'Light Mode'}</p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
            </button>
          </div>
        </div>

        {/* Notifications Settings */}
        <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-indigo-400" />
            Notification Channels
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div>
                <p className="text-sm font-bold text-white">Booking Confirmation Emails</p>
                <p className="text-xs text-slate-400">Receive digital QR pass link via email immediately</p>
              </div>
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={() => setEmailNotifs(!emailNotifs)}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div>
                <p className="text-sm font-bold text-white">Event Reminder SMS</p>
                <p className="text-xs text-slate-400">Get SMS alerts 24h prior to event start</p>
              </div>
              <input
                type="checkbox"
                checked={smsNotifs}
                onChange={() => setSmsNotifs(!smsNotifs)}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div>
                <p className="text-sm font-bold text-white">New Event Recommendations</p>
                <p className="text-xs text-slate-400">Weekly curated events based on your category favorites</p>
              </div>
              <input
                type="checkbox"
                checked={marketingNotifs}
                onChange={() => setMarketingNotifs(!marketingNotifs)}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>
          </div>

          <button
            onClick={handleSavePreferences}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" /> Save Preferences
          </button>
          {savedMsg && <span className="text-xs text-emerald-400 font-bold ml-2">✓ Settings updated!</span>}
        </div>

        {/* Demo State Control */}
        <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-amber-400" />
            Reset Application Data
          </h3>
          <p className="text-xs text-slate-400">
            Restore initial demo events, default users, bookings, and notifications state.
          </p>
          <button
            onClick={resetDemoData}
            className="px-5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Reset Demo State
          </button>
        </div>

      </div>
    </div>
  );
}
