'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Heart, Users, ArrowRight, Sparkles } from 'lucide-react';
import { EventItem } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { toggleFavorite, getFavorites } from '@/lib/storage';

interface EventCardProps {
  event: EventItem;
  onFavoriteToggle?: () => void;
}

export function EventCard({ event, onFavoriteToggle }: EventCardProps) {
  const { user } = useAuth();
  const [isFav, setIsFav] = useState(() => {
    if (!user) return false;
    return getFavorites(user.id).includes(event.id);
  });

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    const updated = toggleFavorite(user.id, event.id);
    setIsFav(updated.includes(event.id));
    if (onFavoriteToggle) onFavoriteToggle();
  };

  const percentSeatsLeft = Math.round((event.availableSeats / event.capacity) * 100);

  return (
    <div className="group relative rounded-3xl glass-card border border-slate-800/80 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col overflow-hidden">
      
      {/* Image container */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-900">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
            {event.category}
          </span>
          {event.featured && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center gap-1 shadow-md">
              <Sparkles className="w-3 h-3 fill-current" /> Featured
            </span>
          )}
        </div>

        {/* Heart Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2.5 rounded-full bg-slate-900/70 border border-slate-700 text-slate-300 hover:text-rose-500 hover:bg-slate-900 transition-colors backdrop-blur-md"
          title="Save to favorites"
        >
          <Heart className={`w-4 h-4 transition-colors ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Price Pill */}
        <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-2xl bg-indigo-600/90 text-white font-extrabold text-sm backdrop-blur-md shadow-lg border border-indigo-400/30">
          {event.price === 0 ? 'FREE' : formatCurrency(event.price)}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center gap-3 text-xs text-indigo-400 font-medium mb-1.5">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(event.date)}
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {event.startTime}
            </span>
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
            {event.title}
          </h3>

          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {event.shortDescription}
          </p>
        </div>

        {/* Location & Capacity Progress */}
        <div className="space-y-3 pt-2 border-t border-slate-800/80">
          <div className="flex items-center gap-1.5 text-xs text-slate-300 truncate">
            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span className="truncate">{event.venue}, {event.city}</span>
          </div>

          {/* Seat Capacity Bar */}
          <div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3 text-slate-500" />
                Capacity
              </span>
              <span className={percentSeatsLeft < 20 ? 'text-amber-400 font-bold' : 'text-slate-300'}>
                {event.availableSeats} seats left ({percentSeatsLeft}%)
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  percentSeatsLeft < 20
                    ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                    : 'bg-gradient-to-r from-indigo-500 to-purple-500'
                }`}
                style={{ width: `${Math.min(100, Math.max(5, 100 - percentSeatsLeft))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Link
          href={`/events/${event.id}`}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 text-slate-200 hover:text-white font-medium text-xs flex items-center justify-center gap-2 border border-slate-700/80 hover:border-indigo-500/50 transition-all duration-200"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </div>
  );
}
