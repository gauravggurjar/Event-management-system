'use client';

import React, { useState } from 'react';
import { X, QrCode, Search, CheckCircle2, AlertCircle, UserCheck } from 'lucide-react';
import { checkInAttendee } from '@/lib/storage';
import { Booking } from '@/types';
import { useAuth } from '@/context/auth-context';

interface CheckinScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckInSuccess?: () => void;
}

export function CheckinScannerModal({ isOpen, onClose, onCheckInSuccess }: CheckinScannerModalProps) {
  const { user } = useAuth();
  const [bookingId, setBookingId] = useState('');
  const [result, setResult] = useState<{ success: boolean; message: string; booking?: Booking } | null>(null);

  if (!isOpen) return null;

  const handleScanOrSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingId.trim()) return;

    const res = checkInAttendee(bookingId.trim(), user?.name || 'Organizer');
    setResult(res);
    if (res.success && onCheckInSuccess) {
      onCheckInSuccess();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl glass-card border border-slate-800 p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Attendee Check-In Scanner</h3>
              <p className="text-xs text-slate-400">Scan QR Code or enter Booking ID</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleScanOrSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 uppercase tracking-wider">
              Enter Booking ID or QR Code String
            </label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
              <input
                type="text"
                value={bookingId}
                onChange={(e) => {
                  setBookingId(e.target.value);
                  setResult(null);
                }}
                placeholder="e.g. BKG-8921"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                required
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 shadow-lg shadow-amber-500/20"
            >
              <UserCheck className="w-4 h-4" />
              <span>Verify & Check In</span>
            </button>
          </div>
        </form>

        {/* Demo Quick Fills */}
        <div className="pt-2 border-t border-slate-800">
          <p className="text-[11px] text-slate-400 mb-1">Demo Quick Tests:</p>
          <div className="flex flex-wrap gap-2">
            {['BKG-8921', 'BKG-4310', 'BKG-7729'].map((id) => (
              <button
                key={id}
                onClick={() => {
                  setBookingId(id);
                  const res = checkInAttendee(id, user?.name || 'Organizer');
                  setResult(res);
                  if (res.success && onCheckInSuccess) onCheckInSuccess();
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-indigo-300 border border-slate-700"
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Result */}
        {result && (
          <div
            className={`p-4 rounded-2xl border text-xs space-y-2 animate-in zoom-in-95 ${
              result.success
                ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {result.success ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-bold text-sm">{result.message}</p>
                {result.booking && (
                  <div className="mt-2 space-y-1 text-[11px] text-slate-300 border-t border-slate-700/50 pt-2">
                    <p><strong>Event:</strong> {result.booking.eventTitle}</p>
                    <p><strong>Attendee:</strong> {result.booking.userName} ({result.booking.userEmail})</p>
                    <p><strong>Pass:</strong> {result.booking.ticketTypeName} (x{result.booking.quantity})</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
