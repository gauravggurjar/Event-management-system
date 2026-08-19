'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Sparkles, Calendar, ArrowRight, ShieldCheck, Zap, Globe, Star, Users, CheckCircle, Flame, PlusCircle } from 'lucide-react';
import { EventCard } from '@/components/event-card';
import { getEvents, getCategories } from '@/lib/storage';
import { EventItem, EventCategory } from '@/types';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    setEvents(getEvents());
    setCategories(getCategories());
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/events?query=${encodeURIComponent(searchQuery)}&cat=${selectedCategory}`);
  };

  const featuredEvents = events.filter((e) => e.featured || e.rating && e.rating >= 4.8).slice(0, 6);

  return (
    <div className="space-y-24">
      
      {/* Hero Section */}
      <section className="relative pt-6 pb-12 overflow-hidden">
        {/* Glow background effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/30 via-purple-600/20 to-pink-500/30 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-indigo-500/30 text-indigo-300 text-xs font-semibold shadow-lg shadow-indigo-500/10">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span>Next-Generation Event Management & Ticketing</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Create Moments. <br />
              <span className="text-gradient">Manage Events.</span> <br />
              Make Memories.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Everything you need to discover, organize, manage, and experience unforgettable events — all in one powerful platform.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/events"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/create-event"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <PlusCircle className="w-4 h-4 text-indigo-400" />
                <span>Create an Event</span>
              </Link>
            </div>

            {/* Hero Quick Search Bar */}
            <form onSubmit={handleSearchSubmit} className="pt-6">
              <div className="p-2 rounded-2xl glass-card border border-slate-800 flex flex-col sm:flex-row items-center gap-2 shadow-2xl">
                <div className="relative flex-1 w-full">
                  <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search music, tech conferences, sports..."
                    className="w-full pl-11 pr-4 py-3 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>{c.name}</option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Right Visual 3D Graphic */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden glass-card border border-slate-700/80 p-3 shadow-2xl animate-float">
                <img
                  src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80"
                  alt="Sunburn Music Festival"
                  className="w-full h-[420px] object-cover rounded-2xl"
                />
                
                {/* Floating overlay badges */}
                <div className="absolute top-8 right-8 px-4 py-2 rounded-2xl glass-card border border-slate-700/80 text-xs font-bold text-white flex items-center gap-2 shadow-xl animate-pulse">
                  <Flame className="w-4 h-4 text-amber-400" />
                  <span>Trending Event</span>
                </div>

                <div className="absolute bottom-8 left-8 right-8 p-4 rounded-2xl glass-card border border-slate-700/80 backdrop-blur-xl shadow-2xl space-y-2">
                  <div className="flex items-center justify-between text-xs text-indigo-400 font-semibold">
                    <span>Sunburn Music Festival 2026</span>
                    <span className="text-emerald-400">1.4k Seats Left</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">Vagator Beach Arena, Goa</h3>
                  <div className="flex items-center justify-between text-xs text-slate-300 pt-1 border-t border-slate-800">
                    <span className="font-extrabold text-indigo-300">$99 / VIP</span>
                    <Link href="/events/evt-1" className="text-indigo-400 font-semibold hover:underline">
                      Book Pass &rarr;
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl glass-card border border-slate-800">
        <div className="text-center space-y-1">
          <p className="text-3xl sm:text-4xl font-black text-gradient">100K+</p>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Tickets Booked</p>
        </div>
        <div className="text-center space-y-1">
          <p className="text-3xl sm:text-4xl font-black text-gradient-amber">500+</p>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Active Hosts</p>
        </div>
        <div className="text-center space-y-1">
          <p className="text-3xl sm:text-4xl font-black text-gradient">99.9%</p>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">System Uptime</p>
        </div>
        <div className="text-center space-y-1">
          <p className="text-3xl sm:text-4xl font-black text-gradient-amber">4.9 ★</p>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">User Satisfaction</p>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Handpicked Experiences
            </div>
            <h2 className="text-3xl font-extrabold text-white">Featured Events</h2>
          </div>
          <Link
            href="/events"
            className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 group"
          >
            <span>View All Events ({events.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredEvents.map((evt) => (
            <EventCard key={evt.id} event={evt} />
          ))}
        </div>
      </section>

      {/* Browse by Category Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Explore Interests</span>
          <h2 className="text-3xl font-extrabold text-white">Browse by Category</h2>
          <p className="text-xs text-slate-400">Discover events tailored to your passions and professional growth</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => {
            const count = events.filter((e) => e.category.toLowerCase() === cat.name.toLowerCase()).length;
            return (
              <Link
                key={cat.id}
                href={`/events?cat=${cat.slug}`}
                className="group relative p-5 rounded-2xl glass-card border border-slate-800 hover:border-indigo-500/50 text-center space-y-3 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm group-hover:text-indigo-300 transition-colors">
                    {cat.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{count || Math.floor(2 + Math.random() * 8)} Events</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How it Works Section */}
      <section className="p-10 sm:p-14 rounded-3xl glass-card border border-slate-800 space-y-12">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Simple & Fast</span>
          <h2 className="text-3xl font-extrabold text-white">How Evently Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-4 p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-black text-lg flex items-center justify-center mx-auto">
              1
            </div>
            <h3 className="font-bold text-white text-base">Discover Events</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Browse thousands of music festivals, tech conferences, workshops, and sports tournaments around the world.
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30 font-black text-lg flex items-center justify-center mx-auto">
              2
            </div>
            <h3 className="font-bold text-white text-base">Book Instantly</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Select ticket tiers, customize attendee info, and pay securely in seconds with zero hidden processing fees.
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 font-black text-lg flex items-center justify-center mx-auto">
              3
            </div>
            <h3 className="font-bold text-white text-base">Get Digital QR Pass</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive your mobile digital ticket with a unique scannable QR code for seamless venue entry.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Host Banner */}
      <section className="relative rounded-3xl overflow-hidden p-10 sm:p-14 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-950 border border-indigo-500/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-xl text-center md:text-left">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            For Organizers & Creators
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
            Ready to host your next sold-out event?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Publish your event in less than 2 minutes. Track live ticket sales, scan QR codes at venue doors, and analyze revenue in real-time.
          </p>
        </div>
        <Link
          href="/create-event"
          className="px-8 py-4 rounded-2xl bg-white text-slate-950 hover:bg-slate-100 font-extrabold text-sm shadow-2xl hover:scale-105 transition-all whitespace-nowrap"
        >
          Start Host Portal &rarr;
        </Link>
      </section>

    </div>
  );
}
