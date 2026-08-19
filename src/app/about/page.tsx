'use client';

import React from 'react';
import { Sparkles, ShieldCheck, Zap, Globe, Heart, Award, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="space-y-16 py-4">
      {/* Hero */}
      <div className="p-8 sm:p-14 rounded-3xl glass-card border border-slate-800 space-y-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Empowering Global Gathering
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
          We are building the future of live events.
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Evently is built for creators, organizers, and attendees who demand speed, beautiful aesthetics, and seamless mobile check-ins.
        </p>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-extrabold text-white">Lightning Fast</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Zero friction checkout with instant digital QR pass generation and real-time mobile door check-ins.
          </p>
        </div>

        <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-extrabold text-white">100% Secure</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Encrypted QR tickets preventing counterfeit passes and scalper fraud.
          </p>
        </div>

        <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-extrabold text-white">Global Reach</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Powering music festivals, tech summits, and university sports across 20+ countries.
          </p>
        </div>
      </div>

      {/* Team */}
      <div className="space-y-8 text-center">
        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold text-white">Meet Our Founding Team</h2>
          <p className="text-xs text-slate-400">Passionate event planners, engineers, and product designers</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Alex Rivera', role: 'Co-Founder & CEO', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
            { name: 'Elena Rostova', role: 'Head of Event Operations', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80' },
            { name: 'Marcus Vance', role: 'VP of Product Engineering', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' },
            { name: 'Sarah Connor', role: 'Chief Platform Security Officer', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80' },
          ].map((m) => (
            <div key={m.name} className="p-6 rounded-3xl glass-card border border-slate-800 space-y-3">
              <img src={m.avatar} alt={m.name} className="w-20 h-20 rounded-2xl object-cover mx-auto shadow-lg" />
              <h4 className="font-bold text-white text-base">{m.name}</h4>
              <p className="text-xs text-indigo-400 font-semibold">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
