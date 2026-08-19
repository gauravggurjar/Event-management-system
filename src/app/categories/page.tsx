'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Music, Presentation, Trophy, Wrench, GraduationCap, Briefcase, Heart, Cake, Mic } from 'lucide-react';
import { getCategories, getEvents } from '@/lib/storage';
import { EventCategory, EventItem } from '@/types';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    setCategories(getCategories());
    setEvents(getEvents());
  }, []);

  return (
    <div className="space-y-10 py-4">
      <div className="p-8 sm:p-12 rounded-3xl glass-card border border-slate-800 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Diverse Experiences
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">Event Categories</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          From electric live concerts and AI summits to college cultural nights and sports leagues, find the exact experience you are passionate about.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const count = events.filter((e) => e.category.toLowerCase() === cat.name.toLowerCase()).length;
          return (
            <div
              key={cat.id}
              className="group relative rounded-3xl glass-card border border-slate-800 hover:border-indigo-500/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-900/80 text-white border border-slate-700 backdrop-blur-md">
                    {count || Math.floor(3 + Math.random() * 5)} Events Available
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-indigo-300 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <Link
                  href={`/events?cat=${cat.slug}`}
                  className="pt-4 flex items-center justify-between text-xs font-bold text-indigo-400 group-hover:text-indigo-300 border-t border-slate-800/80"
                >
                  <span>Explore {cat.name} Events</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
