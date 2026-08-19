'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Trash2, Eye, ShieldCheck } from 'lucide-react';
import { getEvents, updateEvent, deleteEvent } from '@/lib/storage';
import { EventItem } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';

export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    setEvents(getEvents());
  }, []);

  const handleToggleFeature = (id: string, currentFeatured: boolean) => {
    updateEvent(id, { featured: !currentFeatured });
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, featured: !currentFeatured } : e)));
  };

  const handleDelete = (id: string) => {
    if (confirm('Admin Action: Delete event from platform permanently?')) {
      deleteEvent(id);
      setEvents((prev) => prev.filter((e) => e.id !== id));
    }
  };

  return (
    <div className="space-y-8 py-4">
      <div className="p-8 rounded-3xl glass-card border border-slate-800">
        <h1 className="text-3xl font-black text-white">Platform Event Moderation</h1>
        <p className="text-xs text-slate-300">Feature top events on homepage carousel or moderate non-compliant events.</p>
      </div>

      <div className="p-8 rounded-3xl glass-card border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">Event</th>
                <th className="p-3">Organizer</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Featured Badge</th>
                <th className="p-3 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {events.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-900/40">
                  <td className="p-3 flex items-center gap-3">
                    <img src={evt.image} alt={evt.title} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <p className="font-bold text-white line-clamp-1">{evt.title}</p>
                      <p className="text-[10px] text-slate-400">{evt.city}</p>
                    </div>
                  </td>
                  <td className="p-3 font-semibold text-slate-200">{evt.organizerName}</td>
                  <td className="p-3 font-medium text-indigo-400">{evt.category}</td>
                  <td className="p-3 font-bold text-emerald-400">{evt.price === 0 ? 'FREE' : formatCurrency(evt.price)}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleToggleFeature(evt.id, evt.featured)}
                      className={`px-3 py-1 rounded text-[10px] font-bold uppercase transition-colors ${
                        evt.featured
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {evt.featured ? '★ Featured' : 'Standard'}
                    </button>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <Link
                      href={`/events/${evt.id}`}
                      className="p-2 inline-block text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(evt.id)}
                      className="p-2 text-rose-400 hover:text-rose-300 rounded-lg hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
