'use client';

import React, { useState, useEffect } from 'react';
import { getBookings } from '@/lib/storage';
import { Booking } from '@/types';
import { formatCurrency } from '@/lib/utils';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  return (
    <div className="space-y-8 py-4">
      <div className="p-8 rounded-3xl glass-card border border-slate-800">
        <h1 className="text-3xl font-black text-white">Global Booking Ledger</h1>
        <p className="text-xs text-slate-300">Complete transaction history across all organizers and events.</p>
      </div>

      <div className="p-8 rounded-3xl glass-card border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">Booking ID</th>
                <th className="p-3">User</th>
                <th className="p-3">Event</th>
                <th className="p-3">Pass Type</th>
                <th className="p-3">Qty</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Booking Date</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-900/40">
                  <td className="p-3 font-mono font-bold text-indigo-400">#{b.id}</td>
                  <td className="p-3 font-semibold text-white">{b.userName}</td>
                  <td className="p-3 text-slate-300 truncate max-w-[180px]">{b.eventTitle}</td>
                  <td className="p-3 text-slate-400">{b.ticketTypeName}</td>
                  <td className="p-3 font-bold text-white">{b.quantity}</td>
                  <td className="p-3 font-bold text-emerald-400">{formatCurrency(b.totalAmount)}</td>
                  <td className="p-3 font-mono text-slate-400">{b.bookingDate}</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold capitalize ${
                      b.status === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400' :
                      b.status === 'checked-in' ? 'bg-blue-500/20 text-blue-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {b.status}
                    </span>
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
