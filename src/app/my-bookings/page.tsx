'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Ticket, Calendar, MapPin, QrCode, ArrowRight, AlertCircle, CheckCircle2, Search, XCircle } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { getBookings, updateBookingStatus } from '@/lib/storage';
import { Booking } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';

export default function MyBookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    if (user) {
      const all = getBookings();
      setBookings(all.filter((b) => b.userId === user.id));
    }
  }, [user]);

  const handleCancelBooking = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      updateBookingStatus(bookingId, 'cancelled');
      setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b)));
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (filterStatus === 'all') return true;
    return b.status === filterStatus;
  });

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
          <Ticket className="w-4 h-4" /> Digital Ticket Wallet
        </div>
        <h1 className="text-3xl font-black text-white">My Booked Passes</h1>
        <p className="text-xs sm:text-sm text-slate-300">
          View your confirmed passes, download digital QR tickets, or manage attendees.
        </p>

        {/* Tabs */}
        <div className="flex items-center gap-2 pt-2">
          {['all', 'confirmed', 'checked-in', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-colors ${
                filterStatus === st
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {st} ({st === 'all' ? bookings.length : bookings.filter((b) => b.status === st).length})
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="p-12 text-center rounded-3xl glass-card border border-slate-800 space-y-4">
            <Ticket className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-xl font-bold text-white">No Booked Passes Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              You haven't booked any passes matching this filter status yet.
            </p>
            <Link
              href="/events"
              className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs"
            >
              Explore Events Now
            </Link>
          </div>
        ) : (
          filteredBookings.map((bkg) => (
            <div
              key={bkg.id}
              className="p-6 rounded-3xl glass-card border border-slate-800 hover:border-indigo-500/40 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 transition-all"
            >
              <div className="flex items-start md:items-center gap-4 flex-1">
                <img
                  src={bkg.eventImage}
                  alt={bkg.eventTitle}
                  className="w-20 h-20 rounded-2xl object-cover border border-slate-800 flex-shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-indigo-400 font-bold">#{bkg.id}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        bkg.status === 'confirmed'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : bkg.status === 'checked-in'
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {bkg.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white line-clamp-1">{bkg.eventTitle}</h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-500" />{formatDate(bkg.eventDate)}</span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-500" />{bkg.eventVenue}</span>
                  </div>

                  <p className="text-xs text-slate-300 pt-1">
                    Pass: <strong>{bkg.ticketTypeName}</strong> (x{bkg.quantity}) &bull; Total: <span className="text-emerald-400 font-bold">{formatCurrency(bkg.totalAmount)}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 border-t md:border-t-0 pt-4 md:pt-0 border-slate-800">
                {bkg.status !== 'cancelled' && (
                  <Link
                    href={`/ticket/${bkg.id}`}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 shadow-lg shadow-indigo-500/20"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>View Digital Ticket</span>
                  </Link>
                )}

                {bkg.status === 'confirmed' && (
                  <button
                    onClick={() => handleCancelBooking(bkg.id)}
                    className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
