'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Mail, MapPin, Phone, Send, Heart } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Event<span className="text-gradient">ly</span>
              </span>
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Create Moments. Manage Events. Make Memories. Everything you need to discover, organize, manage, and experience unforgettable events all in one platform.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-indigo-400" /> San Francisco &bull; New York &bull; London
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><Link href="/events" className="hover:text-indigo-400 transition-colors">All Events</Link></li>
              <li><Link href="/categories" className="hover:text-indigo-400 transition-colors">Event Categories</Link></li>
              <li><Link href="/create-event" className="hover:text-indigo-400 transition-colors">Host an Event</Link></li>
              <li><Link href="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-indigo-400 transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Platform Dashboards */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><Link href="/my-bookings" className="hover:text-indigo-400 transition-colors">My Bookings</Link></li>
              <li><Link href="/organizer" className="hover:text-indigo-400 transition-colors">Organizer Portal</Link></li>
              <li><Link href="/admin" className="hover:text-indigo-400 transition-colors">Admin Dashboard</Link></li>
              <li><Link href="/profile" className="hover:text-indigo-400 transition-colors">Account Settings</Link></li>
              <li><Link href="/login" className="hover:text-indigo-400 transition-colors">Sign In</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Stay Updated</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to receive weekly curated event digests, VIP ticket drops, and organizer tips.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-emerald-400 font-medium animate-in fade-in">
                  ✓ Thanks for subscribing!
                </p>
              )}
            </form>
          </div>

        </div>

        <div className="border-t border-slate-800/80 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Evently Inc. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Engineered with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for event creators worldwide.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
