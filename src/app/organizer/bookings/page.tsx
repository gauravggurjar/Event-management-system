'use client';

import React, { useState, useEffect } from 'react';
import { Search, Download, QrCode, UserCheck, CheckCircle2, XCircle } from 'lucide-react';
import { getBookings, updateBookingStatus } from '@/lib/storage';
import { Booking } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { CheckinScannerModal } from '@/components/checkin-scanner-modal';

export default function OrganizerBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [scannerOpen, setScannerOpen] = useState(false);

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  const handleManualCheckIn = (id: string) => {
    updateBookingStatus(id, 'checked-in');
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'checked-in', checkedInAt: new Date().toISOString() } : b)));
  };

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Booking ID,Attendee Name,Email,Event,Pass Type,Qty,Amount,Status']
        .concat(
          bookings.map((b) => `${b.id},"${b.userName}",${b.userEmail},"${b.eventTitle}",${b.ticketTypeName},${b.quantity},${b.totalAmount},${b.status}`)
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `attendee_roster_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredBookings = bookings.filter((b) => {
    if (statusFilter !== 'all' && b.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = b.userName.toLowerCase().includes(q);
      const matchEmail = b.userEmail.toLowerCase().includes(q);
      const matchId = b.id.toLowerCase().includes(q);
      const matchEvent = b.eventTitle.toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchId && !matchEvent) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8 py-4">
      <CheckinScannerModal
        isOpen={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onCheckInSuccess={() => setBookings(getBookings())}
      />

      <div className="p-8 rounded-3xl glass-card border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">Attendee Roster & Bookings</h1>
          <p className="text-xs text-slate-300">View ticket holders, process venue door check-ins, or export CSV.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setScannerOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2"
          >
            <QrCode className="w-4 h-4" /> QR Check-In Scanner
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white font-bold text-xs flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-indigo-400" /> Export CSV
          </button>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="p-4 rounded-2xl glass-card border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search attendee, email, or Booking ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {['all', 'confirmed', 'checked-in', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize ${
                statusFilter === st ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="p-8 rounded-3xl glass-card border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">Booking ID</th>
                <th className="p-3">Attendee Name</th>
                <th className="p-3">Contact Email</th>
                <th className="p-3">Event Title</th>
                <th className="p-3">Pass Type</th>
                <th className="p-3">Total Paid</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Check-In Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-900/40">
                  <td className="p-3 font-mono font-bold text-indigo-400">#{b.id}</td>
                  <td className="p-3 font-bold text-white">{b.userName}</td>
                  <td className="p-3 text-slate-400">{b.userEmail}</td>
                  <td className="p-3 text-slate-300 max-w-[160px] truncate">{b.eventTitle}</td>
                  <td className="p-3">{b.ticketTypeName} (x{b.quantity})</td>
                  <td className="p-3 font-bold text-emerald-400">{formatCurrency(b.totalAmount)}</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold capitalize ${
                      b.status === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400' :
                      b.status === 'checked-in' ? 'bg-blue-500/20 text-blue-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {b.status === 'confirmed' ? (
                      <button
                        onClick={() => handleManualCheckIn(b.id)}
                        className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold hover:bg-amber-500/20"
                      >
                        Check In Now
                      </button>
                    ) : b.status === 'checked-in' ? (
                      <span className="text-[11px] text-blue-400 font-semibold flex items-center justify-end gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Checked In
                      </span>
                    ) : (
                      <span className="text-slate-500">Cancelled</span>
                    )}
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
