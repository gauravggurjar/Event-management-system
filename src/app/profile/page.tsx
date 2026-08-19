'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { User, Ticket, Heart, Calendar, MapPin, Mail, Phone, Edit3, Check, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { getBookings, getFavorites, getEvents } from '@/lib/storage';
import { Booking, EventItem } from '@/types';
import { EventCard } from '@/components/event-card';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [userBookings, setUserBookings] = useState<Booking[]>([]);
  const [favoriteEvents, setFavoriteEvents] = useState<EventItem[]>([]);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
  });

  useEffect(() => {
    if (user) {
      const allBookings = getBookings();
      setUserBookings(allBookings.filter((b) => b.userId === user.id));

      const favIds = getFavorites(user.id);
      const allEvents = getEvents();
      setFavoriteEvents(allEvents.filter((e) => favIds.includes(e.id)));
      setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        location: user.location || '',
        bio: user.bio || '',
      });
    }
  }, [user]);

  if (!user) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setEditing(false);
  };

  return (
    <div className="space-y-10 py-4">
      {/* Profile Header */}
      <div className="p-8 sm:p-10 rounded-3xl glass-card border border-slate-800 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-2 border-indigo-500/50 shadow-2xl"
          />
          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <h1 className="text-2xl sm:text-3xl font-black text-white">{user.name}</h1>
              <span className="px-3 py-1 rounded-full text-xs font-bold capitalize bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                {user.role} Account
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
              {user.bio || 'Event lover & active community member on Evently.'}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-300 pt-2">
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-indigo-400" />{user.email}</span>
              {user.phone && <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-purple-400" />{user.phone}</span>}
              {user.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-emerald-400" />{user.location}</span>}
            </div>
          </div>

          <button
            onClick={() => setEditing(!editing)}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-2"
          >
            <Edit3 className="w-4 h-4 text-indigo-400" />
            <span>{editing ? 'Cancel' : 'Edit Profile'}</span>
          </button>
        </div>
      </div>

      {/* Edit Profile Form Modal/Block */}
      {editing && (
        <form onSubmit={handleSaveProfile} className="p-8 rounded-3xl glass-card border border-indigo-500/40 space-y-4 animate-in fade-in">
          <h3 className="text-lg font-bold text-white">Update Personal Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Phone Number</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">Bio</label>
            <textarea
              rows={2}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2"
          >
            <Check className="w-4 h-4" /> Save Changes
          </button>
        </form>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link href="/my-bookings" className="p-6 rounded-3xl glass-card border border-slate-800 hover:border-indigo-500/50 space-y-2 transition-all">
          <div className="flex items-center justify-between">
            <Ticket className="w-6 h-6 text-indigo-400" />
            <span className="text-2xl font-black text-white">{userBookings.length}</span>
          </div>
          <p className="text-xs font-bold text-slate-300">Booked Tickets</p>
          <p className="text-[11px] text-indigo-400 font-medium">View active digital passes &rarr;</p>
        </Link>

        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <Heart className="w-6 h-6 text-rose-500" />
            <span className="text-2xl font-black text-white">{favoriteEvents.length}</span>
          </div>
          <p className="text-xs font-bold text-slate-300">Saved Favorites</p>
          <p className="text-[11px] text-slate-400">Events in your wishlist</p>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <Calendar className="w-6 h-6 text-emerald-400" />
            <span className="text-2xl font-black text-white">{userBookings.filter(b => b.status === 'confirmed').length}</span>
          </div>
          <p className="text-xs font-bold text-slate-300">Upcoming Events</p>
          <p className="text-[11px] text-slate-400">Confirmed & active</p>
        </div>
      </div>

      {/* Favorites Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
          Saved Favorite Events
        </h2>

        {favoriteEvents.length === 0 ? (
          <div className="p-8 text-center rounded-3xl glass-card border border-slate-800 text-xs text-slate-400">
            No saved events yet. Click the heart icon on any event card to save it here!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
