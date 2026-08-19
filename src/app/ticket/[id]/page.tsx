'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Ticket, Calendar, MapPin, Printer, ArrowLeft, CheckCircle2, Sparkles, User, ShieldCheck } from 'lucide-react';
import { getBookingById } from '@/lib/storage';
import { Booking } from '@/types';
import { QRCodeDisplay } from '@/components/qr-code-display';
import { formatDate, formatCurrency } from '@/lib/utils';

export default function TicketDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (id) {
      const found = getBookingById(id);
      if (found) setBooking(found);
    }
  }, [id]);

  if (!booking) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Ticket Not Found</h2>
        <p className="text-xs text-slate-400">Invalid Booking ID or pass removed.</p>
        <button onClick={() => router.push('/my-bookings')} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
          Go to My Bookings
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      {/* Back & Print Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.push('/my-bookings')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Bookings
        </button>

        <button
          onClick={handlePrint}
          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white text-xs font-semibold flex items-center gap-2"
        >
          <Printer className="w-4 h-4 text-indigo-400" />
          <span>Print / Save Pass</span>
        </button>
      </div>

      {/* Digital Pass Card Container */}
      <div className="rounded-3xl glass-card border border-indigo-500/40 overflow-hidden shadow-2xl relative">
        
        {/* Ticket Top Banner */}
        <div className="relative h-44 bg-slate-900 overflow-hidden">
          <img src={booking.eventImage} alt={booking.eventTitle} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          
          <div className="absolute top-4 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span className="text-lg font-black text-white tracking-wider">EVENTLY OFFICIAL PASS</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-600 text-white shadow-lg">
              #{booking.id}
            </span>
          </div>

          <div className="absolute bottom-4 left-6 right-6">
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">{booking.eventTitle}</h1>
          </div>
        </div>

        {/* Ticket Content Body */}
        <div className="p-6 sm:p-8 space-y-8 bg-slate-950/90">
          
          {/* Main Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Info Column */}
            <div className="md:col-span-7 space-y-6">
              
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-slate-400">Primary Attendee</p>
                <p className="text-lg font-extrabold text-white flex items-center gap-2">
                  <User className="w-4 h-4 text-indigo-400" /> {booking.userName}
                </p>
                <p className="text-xs text-slate-400">{booking.userEmail}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Date & Time</p>
                  <p className="text-xs font-bold text-white">{formatDate(booking.eventDate)}</p>
                  <p className="text-xs text-indigo-400 font-medium">{booking.eventTime}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Pass Type & Quantity</p>
                  <p className="text-xs font-bold text-white">{booking.ticketTypeName}</p>
                  <p className="text-xs text-emerald-400 font-bold">{booking.quantity} Ticket(s)</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 space-y-1">
                <p className="text-[10px] uppercase font-bold text-slate-400">Venue Address</p>
                <p className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  {booking.eventVenue}
                </p>
              </div>

              {/* Status Badge */}
              <div className="pt-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-emerald-400">Verified Ticket &bull; Ready for Venue Entrance</span>
              </div>
            </div>

            {/* Right QR Code Column */}
            <div className="md:col-span-5 text-center p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="inline-block">
                <QRCodeDisplay value={booking.qrCodeData} size={150} />
              </div>
              <div>
                <p className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">{booking.qrCodeData}</p>
                <p className="text-[10px] text-slate-500 mt-1">Scan at entrance scanner</p>
              </div>
            </div>

          </div>

          {/* Attendees List if quantity > 1 */}
          {booking.attendees && booking.attendees.length > 0 && (
            <div className="pt-6 border-t border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Ticket Holders ({booking.attendees.length})</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {booking.attendees.map((att, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">{att.name || `Attendee ${idx + 1}`}</p>
                      <p className="text-[10px] text-slate-400">{att.email || 'N/A'}</p>
                    </div>
                    <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                      SEAT #{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
