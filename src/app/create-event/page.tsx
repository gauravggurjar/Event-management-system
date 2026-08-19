'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PlusCircle, Calendar, Clock, MapPin, Ticket, Image as ImageIcon, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, Layers, Users } from 'lucide-react';
import { createEvent, getCategories } from '@/lib/storage';
import { useAuth } from '@/context/auth-context';
import { TicketType, ScheduleItem, Speaker } from '@/types';

export default function CreateEventPage() {
  const router = useRouter();
  const { user } = useAuth();
  const categories = getCategories();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Music');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80');

  const [date, setDate] = useState('2026-10-15');
  const [startTime, setStartTime] = useState('18:00');
  const [endTime, setEndTime] = useState('22:00');
  const [venue, setVenue] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');

  const [capacity, setCapacity] = useState<number>(500);
  const [generalPrice, setGeneralPrice] = useState<number>(49);
  const [vipPrice, setVipPrice] = useState<number>(129);

  const sampleImages = [
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
  ];

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const ticketTypes: TicketType[] = [
      {
        id: `tt-gen-${Date.now()}`,
        name: 'General Admission Pass',
        price: generalPrice,
        available: Math.floor(capacity * 0.7),
        total: Math.floor(capacity * 0.7),
        description: 'Standard access ticket',
      },
      {
        id: `tt-vip-${Date.now()}`,
        name: 'VIP Premium Experience',
        price: vipPrice,
        available: Math.floor(capacity * 0.3),
        total: Math.floor(capacity * 0.3),
        description: 'Includes VIP seating & complimentary lounge access',
      },
    ];

    setTimeout(() => {
      const created = createEvent({
        title: title || 'New Premier Event',
        description: description || 'Join us for an unforgettable experience.',
        shortDescription: shortDescription || 'Premier event experience.',
        category,
        image,
        bannerImage: image,
        date,
        startTime,
        endTime,
        venue: venue || 'Grand Arena',
        address: address || 'Main Street',
        city: city || 'New York, NY',
        organizerId: user?.id || 'usr-2',
        organizerName: user?.name || 'Peak Events',
        organizerAvatar: user?.avatar || 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
        capacity,
        price: generalPrice,
        ticketTypes,
        schedule: [
          { id: 'sch-1', time: startTime, title: 'Gates Open & Welcome Session', speaker: 'Event Host' },
          { id: 'sch-2', time: '19:30', title: 'Main Keynote / Live Performance', speaker: 'Featured Performers' },
        ],
        speakers: [
          { id: 'spk-1', name: 'Featured Guest', role: 'Main Speaker', company: 'Industry Leader', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' }
        ],
        status: 'published',
        featured: true,
        tags: [category, city, '2026'],
      });

      setLoading(false);
      router.push(`/events/${created.id}`);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Event Creation Wizard
        </div>
        <h1 className="text-3xl font-black text-white">Create a New Event</h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Fill out event details, configure ticket tiers, set capacity, and publish instantly.
        </p>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-2 pt-4">
          {[
            { num: 1, label: '1. Basic Info' },
            { num: 2, label: '2. Date & Venue' },
            { num: 3, label: '3. Tickets & Publish' },
          ].map((s) => (
            <div
              key={s.num}
              onClick={() => setStep(s.num as any)}
              className={`p-3 rounded-2xl border text-center cursor-pointer transition-all ${
                step === s.num
                  ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 font-bold'
                  : 'bg-slate-900/50 border-slate-800 text-slate-500'
              }`}
            >
              <span className="text-xs">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handlePublish} className="p-8 rounded-3xl glass-card border border-slate-800 space-y-6">
        
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in">
            <h3 className="text-xl font-bold text-white">Event Basics</h3>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Event Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. AI & SaaS Innovators Summit 2026"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Short Tagline *</label>
                <input
                  type="text"
                  required
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="One sentence summary of the event"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Cover Image URL *</label>
              <input
                type="url"
                required
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
              />
              <div className="flex gap-2 pt-2">
                <span className="text-[11px] text-slate-400">Quick Presets:</span>
                {sampleImages.map((imgUrl, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setImage(imgUrl)}
                    className="text-[11px] text-indigo-400 hover:underline"
                  >
                    Image {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Full Event Description *</label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide event details, schedule highlights, dress code, speaker announcements..."
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
              />
            </div>
          </div>
        )}

        {/* Step 2: Date & Venue */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in">
            <h3 className="text-xl font-bold text-white">Date & Location Details</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Event Date *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Start Time *</label>
                <input
                  type="time"
                  required
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">End Time *</label>
                <input
                  type="time"
                  required
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Venue Name *</label>
              <input
                type="text"
                required
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. Grand Convention Center"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="100 Main St"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">City & State *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="San Francisco, CA"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Capacity & Tickets */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in">
            <h3 className="text-xl font-bold text-white">Tickets & Pricing Configuration</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Total Venue Capacity *</label>
                <input
                  type="number"
                  required
                  min="10"
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">General Ticket Price ($) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={generalPrice}
                  onChange={(e) => setGeneralPrice(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">VIP Pass Price ($) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={vipPrice}
                  onChange={(e) => setVipPrice(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>
            </div>

            {/* Live Card Preview */}
            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-2">
              <span className="text-[11px] font-bold text-indigo-400 uppercase">Live Event Summary Preview</span>
              <div className="text-xs text-slate-300">
                <p><strong>Title:</strong> {title || 'Untitled Event'}</p>
                <p><strong>Category:</strong> {category} &bull; <strong>Date:</strong> {date}</p>
                <p><strong>Location:</strong> {venue || 'TBD'}, {city || 'TBD'}</p>
                <p><strong>General Ticket:</strong> ${generalPrice} &bull; <strong>VIP Pass:</strong> ${vipPrice}</p>
              </div>
            </div>
          </div>
        )}

        {/* Form Wizard Navigation */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((step - 1) as any)}
              className="px-4 py-2.5 rounded-xl border border-slate-800 text-slate-400 hover:text-white text-xs font-bold"
            >
              Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((step + 1) as any)}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs flex items-center gap-2 hover:opacity-90 shadow-xl shadow-emerald-500/20"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{loading ? 'Publishing Event...' : 'Publish Event Live'}</span>
            </button>
          )}
        </div>

      </form>
    </div>
  );
}
