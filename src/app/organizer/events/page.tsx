'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, PlusCircle, Edit, Trash2, Eye, EyeOff, Sparkles, MapPin } from 'lucide-react';
import { getEvents, updateEvent, deleteEvent } from '@/lib/storage';
import { EventItem } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';

export default function OrganizerEventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    setEvents(getEvents());
  }, []);

  const handleToggleStatus = (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'published' ? 'unpublished' : 'published';
    updateEvent(id, { status: nextStatus as any });
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, status: nextStatus as any } : e)));
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      deleteEvent(id);
      setEvents((prev) => prev.filter((e) => e.id !== id));
    }
  };

  return (
    <div className="space-y-8 py-4">
      <div className="p-8 rounded-3xl glass-card border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">Managed Events</h1>
          <p className="text-xs text-slate-300">Create, publish, edit, or remove events from catalog.</p>
        </div>

        <Link
          href="/create-event"
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Create New Event
        </Link>
      </div>

      <div className="p-8 rounded-3xl glass-card border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">Event</th>
                <th className="p-3">Category</th>
                <th className="p-3">Date</th>
                <th className="p-3">Capacity</th>
                <th className="p-3">Price</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {events.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-900/40">
                  <td className="p-3 flex items-center gap-3">
                    <img src={evt.image} alt={evt.title} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <p className="font-bold text-white line-clamp-1">{evt.title}</p>
                      <p className="text-[11px] text-slate-400">{evt.venue}, {evt.city}</p>
                    </div>
                  </td>
                  <td className="p-3 font-medium text-indigo-400">{evt.category}</td>
                  <td className="p-3 font-semibold">{formatDate(evt.date)}</td>
                  <td className="p-3">
                    <span className="font-bold text-white">{evt.availableSeats}</span> / {evt.capacity} seats left
                  </td>
                  <td className="p-3 font-bold text-emerald-400">{evt.price === 0 ? 'FREE' : formatCurrency(evt.price)}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleToggleStatus(evt.id, evt.status)}
                      className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-colors ${
                        evt.status === 'published'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {evt.status}
                    </button>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <Link
                      href={`/events/${evt.id}`}
                      className="p-2 inline-block text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                      title="View Event Page"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleDelete(evt.id)}
                      className="p-2 text-rose-400 hover:text-rose-300 rounded-lg hover:bg-rose-500/10"
                      title="Delete Event"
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
