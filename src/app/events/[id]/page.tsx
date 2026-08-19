'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Calendar,
  Clock,
  MapPin,
  Share2,
  Heart,
  Users,
  Ticket,
  Sparkles,
  ChevronLeft,
  UserCheck,
  CheckCircle,
  Map,
} from 'lucide-react';
import { getEventById, getFavorites, toggleFavorite } from '@/lib/storage';
import { EventItem } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { BookingModal } from '@/components/booking-modal';

export default function EventDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const id = params.id as string;

  const [event, setEvent] = useState<EventItem | null>(null);
  const [isFav, setIsFav] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (id) {
      const found = getEventById(id);
      if (found) {
        setEvent(found);
        if (user) {
          setIsFav(getFavorites(user.id).includes(found.id));
        }
      }
    }
  }, [id, user]);

  if (!event) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Event Not Found</h2>
        <p className="text-xs text-slate-400">The event you are looking for does not exist or has been removed.</p>
        <button
          onClick={() => router.push('/events')}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs"
        >
          Back to Events Catalog
        </button>
      </div>
    );
  }

  const handleFavoriteToggle = () => {
    if (!user) return;
    const updated = toggleFavorite(user.id, event.id);
    setIsFav(updated.includes(event.id));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-10 py-4">
      
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
        <div className="h-72 sm:h-96 w-full relative">
          <img
            src={event.bannerImage || event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </div>

        {/* Floating Content overlay */}
        <div className="p-6 sm:p-10 space-y-6 relative -mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-600 text-white shadow-lg">
                {event.category}
              </span>
              {event.featured && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 fill-current" /> Featured Event
                </span>
              )}
            </div>

            {/* Favorite & Share Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleShare}
                className="px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium flex items-center gap-2 backdrop-blur-md transition-colors"
              >
                <Share2 className="w-4 h-4 text-indigo-400" />
                <span>{copied ? 'Link Copied!' : 'Share'}</span>
              </button>

              <button
                onClick={handleFavoriteToggle}
                className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 backdrop-blur-md transition-colors"
                title="Save to Favorites"
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-300'}`} />
              </button>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            {event.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Date & Time</p>
                <p className="text-xs font-semibold text-white">{formatDate(event.date)} &bull; {event.startTime}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Venue</p>
                <p className="text-xs font-semibold text-white truncate">{event.venue}, {event.city}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Seat Capacity</p>
                <p className="text-xs font-semibold text-white">{event.availableSeats} seats remaining</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Details Left, Booking Box Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column (Content) */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* About Event */}
          <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
            <h3 className="text-xl font-extrabold text-white">About This Event</h3>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {event.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-lg bg-slate-900 text-xs text-indigo-400 border border-slate-800">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Event Schedule Timeline */}
          {event.schedule && event.schedule.length > 0 && (
            <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-6">
              <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" />
                Event Agenda & Schedule
              </h3>
              <div className="space-y-4 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {event.schedule.map((item) => (
                  <div key={item.id} className="relative pl-10 space-y-1">
                    <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-indigo-600 border-4 border-slate-950" />
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-indigo-300">
                        {item.time}
                      </span>
                      <h4 className="font-bold text-sm text-white">{item.title}</h4>
                    </div>
                    {item.speaker && (
                      <p className="text-xs text-slate-400">Presented by: <span className="text-indigo-400 font-medium">{item.speaker}</span></p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Speakers / Performers */}
          {event.speakers && event.speakers.length > 0 && (
            <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-6">
              <h3 className="text-xl font-extrabold text-white">Featured Speakers & Performers</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {event.speakers.map((spk) => (
                  <div key={spk.id} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center gap-4">
                    <img src={spk.avatar} alt={spk.name} className="w-14 h-14 rounded-2xl object-cover" />
                    <div>
                      <h4 className="font-bold text-sm text-white">{spk.name}</h4>
                      <p className="text-xs text-indigo-400 font-medium">{spk.role}</p>
                      <p className="text-[11px] text-slate-400">{spk.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Location & Map Section */}
          <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
            <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Map className="w-5 h-5 text-indigo-400" />
              Venue & Location Map
            </h3>
            <p className="text-xs text-slate-300">
              <strong>{event.venue}</strong> &mdash; {event.address}, {event.city}
            </p>
            <div className="h-56 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center text-center p-6 space-y-2 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px]" />
              <MapPin className="w-10 h-10 text-indigo-400 animate-bounce" />
              <p className="text-sm font-bold text-white z-10">{event.venue}</p>
              <p className="text-xs text-slate-400 z-10">{event.address}, {event.city}</p>
            </div>
          </div>

        </div>

        {/* Right Column (Ticket Booking Sticky Card) */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 p-6 rounded-3xl glass-card border border-slate-800 space-y-6 shadow-2xl">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Starting From</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black text-white">
                  {event.price === 0 ? 'FREE' : formatCurrency(event.price)}
                </span>
                <span className="text-xs text-slate-400">/ pass</span>
              </div>
            </div>

            <div className="space-y-3 border-t border-b border-slate-800 py-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Available Ticket Tiers</h4>
              {event.ticketTypes.map((tt) => (
                <div key={tt.id} className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-white">{tt.name}</span>
                    <p className="text-[10px] text-slate-400">{tt.available} available</p>
                  </div>
                  <span className="font-bold text-indigo-400">{formatCurrency(tt.price)}</span>
                </div>
              ))}
            </div>

            {/* Organizer Card */}
            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center gap-3">
              <img src={event.organizerAvatar} alt={event.organizerName} className="w-10 h-10 rounded-xl object-cover" />
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Organized By</p>
                <p className="text-xs font-bold text-white">{event.organizerName}</p>
              </div>
            </div>

            {/* Action CTA */}
            <button
              onClick={() => setBookingModalOpen(true)}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Ticket className="w-5 h-5" />
              <span>Book Pass Now</span>
            </button>
          </div>
        </div>

      </div>

      {/* Booking Modal */}
      <BookingModal
        event={event}
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

    </div>
  );
}
