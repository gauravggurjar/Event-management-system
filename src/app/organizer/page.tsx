'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Ticket, DollarSign, Calendar, Users, QrCode, PlusCircle, ArrowUpRight, TrendingUp, CheckCircle } from 'lucide-react';
import { getEvents, getBookings } from '@/lib/storage';
import { EventItem, Booking } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { RevenueChart } from '@/components/charts/revenue-chart';
import { CheckinScannerModal } from '@/components/checkin-scanner-modal';

export default function OrganizerDashboardPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [scannerOpen, setScannerOpen] = useState(false);

  useEffect(() => {
    setEvents(getEvents());
    setBookings(getBookings());
  }, []);

  const totalRevenue = bookings.reduce((sum, b) => (b.status !== 'cancelled' ? sum + b.totalAmount : sum), 0);
  const totalTicketsSold = bookings.reduce((sum, b) => (b.status !== 'cancelled' ? sum + b.quantity : sum), 0);
  const checkedInCount = bookings.filter((b) => b.status === 'checked-in').length;

  return (
    <div className="space-y-8 py-4">
      {/* Scanner Modal */}
      <CheckinScannerModal
        isOpen={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onCheckInSuccess={() => setBookings(getBookings())}
      />

      {/* Header */}
      <div className="p-8 rounded-3xl glass-card border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <LayoutDashboard className="w-4 h-4" /> Organizer Host Portal
          </div>
          <h1 className="text-3xl font-black text-white">Event Organizer Console</h1>
          <p className="text-xs text-slate-300">Track real-time registrations, revenue, and venue check-ins.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setScannerOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20"
          >
            <QrCode className="w-4 h-4" /> Check-In Scanner
          </button>

          <Link
            href="/create-event"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" /> Create Event
          </Link>
        </div>
      </div>

      {/* Nav Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800">
        <Link href="/organizer" className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">Overview</Link>
        <Link href="/organizer/events" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white">My Events ({events.length})</Link>
        <Link href="/organizer/bookings" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white">Attendees & Roster ({bookings.length})</Link>
        <Link href="/organizer/analytics" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white">Sales Analytics</Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <DollarSign className="w-6 h-6 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-bold flex items-center"><TrendingUp className="w-3 h-3 mr-0.5" /> +18.4%</span>
          </div>
          <p className="text-2xl font-black text-white">{formatCurrency(totalRevenue)}</p>
          <p className="text-xs text-slate-400 font-medium">Total Ticket Revenue</p>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <Ticket className="w-6 h-6 text-indigo-400" />
            <span className="text-xs text-indigo-400 font-bold">Total Sales</span>
          </div>
          <p className="text-2xl font-black text-white">{totalTicketsSold}</p>
          <p className="text-xs text-slate-400 font-medium">Tickets Sold Across Events</p>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <CheckCircle className="w-6 h-6 text-amber-400" />
            <span className="text-xs text-amber-400 font-bold">Door Entry</span>
          </div>
          <p className="text-2xl font-black text-white">{checkedInCount}</p>
          <p className="text-xs text-slate-400 font-medium">Attendees Checked-In</p>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <Calendar className="w-6 h-6 text-purple-400" />
            <span className="text-xs text-purple-400 font-bold">Published</span>
          </div>
          <p className="text-2xl font-black text-white">{events.length}</p>
          <p className="text-xs text-slate-400 font-medium">Total Managed Events</p>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white">Monthly Ticket Sales Performance</h3>
        <RevenueChart />
      </div>

      {/* Recent Bookings Table */}
      <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Recent Attendee Bookings</h3>
          <Link href="/organizer/bookings" className="text-xs font-bold text-amber-400 hover:underline">
            View All Roster &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">Booking ID</th>
                <th className="p-3">Attendee</th>
                <th className="p-3">Event</th>
                <th className="p-3">Pass Type</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {bookings.slice(0, 5).map((b) => (
                <tr key={b.id} className="hover:bg-slate-900/40">
                  <td className="p-3 font-mono font-bold text-indigo-400">#{b.id}</td>
                  <td className="p-3 font-semibold text-white">{b.userName}</td>
                  <td className="p-3 text-slate-300 truncate max-w-[180px]">{b.eventTitle}</td>
                  <td className="p-3 text-slate-400">{b.ticketTypeName} (x{b.quantity})</td>
                  <td className="p-3 font-bold text-emerald-400">{formatCurrency(b.totalAmount)}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${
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
