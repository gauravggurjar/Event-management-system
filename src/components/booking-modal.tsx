'use client';

import React, { useState } from 'react';
import { X, Ticket, ShieldCheck, User, Mail, Phone, ArrowRight, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { EventItem, TicketType } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { createBooking } from '@/lib/storage';
import confetti from 'canvas-confetti';
import { useRouter } from 'next/navigation';

interface BookingModalProps {
  event: EventItem;
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ event, isOpen, onClose }: BookingModalProps) {
  const router = useRouter();
  const { user } = useAuth();

  const [selectedTicket, setSelectedTicket] = useState<TicketType>(
    event.ticketTypes[0] || { id: 'default', name: 'General Admission', price: event.price, available: event.availableSeats, total: event.capacity, description: 'Standard Entry Pass' }
  );
  const [quantity, setQuantity] = useState(1);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Ticket select, 2: Attendee info, 3: Success
  const [loading, setLoading] = useState(false);

  const [attendees, setAttendees] = useState<Array<{ name: string; email: string; phone: string }>>([
    { name: user?.name || '', email: user?.email || '', phone: user?.phone || '' },
  ]);

  if (!isOpen) return null;

  const handleQuantityChange = (delta: number) => {
    const newQty = Math.max(1, Math.min(selectedTicket.available, quantity + delta));
    setQuantity(newQty);

    setAttendees((prev) => {
      if (newQty > prev.length) {
        const extra = Array.from({ length: newQty - prev.length }).map((_, i) => ({
          name: '',
          email: '',
          phone: '',
        }));
        return [...prev, ...extra];
      } else {
        return prev.slice(0, newQty);
      }
    });
  };

  const handleAttendeeChange = (index: number, field: 'name' | 'email' | 'phone', value: string) => {
    setAttendees((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleConfirmBooking = () => {
    setLoading(true);
    setTimeout(() => {
      const booking = createBooking({
        eventId: event.id,
        userId: user?.id || 'usr-1',
        userName: attendees[0]?.name || user?.name || 'Guest User',
        userEmail: attendees[0]?.email || user?.email || 'guest@evently.io',
        ticketTypeId: selectedTicket.id,
        quantity,
        attendees,
      });

      setLoading(false);

      if (booking) {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
        });
        setStep(3);
        setTimeout(() => {
          onClose();
          router.push(`/ticket/${booking.id}`);
        }, 2200);
      }
    }, 1200);
  };

  const totalCost = selectedTicket.price * quantity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-3xl glass-card border border-slate-800 p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 uppercase">
                Step {step} of 2
              </span>
              <span className="text-xs text-slate-400">{event.title}</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1">
              {step === 1 ? 'Select Your Tickets' : step === 2 ? 'Attendee Details' : 'Booking Confirmed!'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Ticket selection */}
        {step === 1 && (
          <div className="space-y-6 py-4 overflow-y-auto pr-1 flex-1">
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Select Ticket Tier
              </label>
              <div className="grid grid-cols-1 gap-3">
                {event.ticketTypes.map((ticket) => {
                  const isSelected = selectedTicket.id === ticket.id;
                  return (
                    <div
                      key={ticket.id}
                      onClick={() => {
                        setSelectedTicket(ticket);
                        if (quantity > ticket.available) setQuantity(Math.max(1, ticket.available));
                      }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/30'
                          : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Ticket className={`w-4 h-4 ${isSelected ? 'text-indigo-400' : 'text-slate-500'}`} />
                          <h4 className="font-bold text-sm text-white">{ticket.name}</h4>
                        </div>
                        <p className="text-xs text-slate-400">{ticket.description}</p>
                        <span className="inline-block text-[11px] text-indigo-400 font-medium mt-1">
                          {ticket.available} seats left
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-black text-white">
                          {ticket.price === 0 ? 'FREE' : formatCurrency(ticket.price)}
                        </span>
                        <p className="text-[10px] text-slate-400">per ticket</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-semibold text-white">Number of Tickets</h4>
                <p className="text-[11px] text-slate-400">Max {selectedTicket.available} per order</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                >
                  -
                </button>
                <span className="text-base font-bold text-white min-w-[24px] text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= selectedTicket.available}
                  className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Price Summary */}
            <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>{selectedTicket.name} x {quantity}</span>
                <span>{formatCurrency(totalCost)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Processing Fee</span>
                <span className="text-emerald-400 font-medium">FREE</span>
              </div>
              <div className="border-t border-slate-800/80 pt-2 flex items-center justify-between text-base font-extrabold text-white">
                <span>Total Amount</span>
                <span className="text-indigo-400">{formatCurrency(totalCost)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Attendee Info */}
        {step === 2 && (
          <div className="space-y-6 py-4 overflow-y-auto pr-1 flex-1">
            <div className="space-y-4">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Primary Ticket Holder & Attendees
              </label>

              {attendees.map((att, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-indigo-400">
                    <span>Attendee {idx + 1} {idx === 0 ? '(Primary Contact)' : ''}</span>
                    <span className="text-slate-500">{selectedTicket.name}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] text-slate-400 mb-1 block">Full Name *</label>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
                        <input
                          type="text"
                          value={att.name}
                          onChange={(e) => handleAttendeeChange(idx, 'name', e.target.value)}
                          placeholder="John Doe"
                          required
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 mb-1 block">Email Address *</label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
                        <input
                          type="email"
                          value={att.email}
                          onChange={(e) => handleAttendeeChange(idx, 'email', e.target.value)}
                          placeholder="john@example.com"
                          required
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Guarantee Notice */}
            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center gap-3 text-xs text-emerald-300">
              <ShieldCheck className="w-5 h-5 flex-shrink-0 text-emerald-400" />
              <span>Instant QR digital pass generated upon checkout. 100% money back guarantee up to 24h prior.</span>
            </div>
          </div>
        )}

        {/* Step 3: Success Overlay */}
        {step === 3 && (
          <div className="py-12 text-center space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <h3 className="text-2xl font-black text-white">Booking Confirmed!</h3>
            <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
              Your digital ticket with QR code has been generated. Redirecting to your printable pass...
            </p>
          </div>
        )}

        {/* Footer Actions */}
        {step !== 3 && (
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            {step === 2 ? (
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl border border-slate-800 text-slate-400 hover:text-white text-xs font-semibold"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step === 1 ? (
              <button
                onClick={() => setStep(2)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center gap-2 hover:opacity-90 shadow-lg shadow-indigo-500/20"
              >
                <span>Continue to Attendee Info</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleConfirmBooking}
                disabled={loading || !attendees[0]?.name || !attendees[0]?.email}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs flex items-center gap-2 hover:opacity-90 disabled:opacity-50 shadow-lg shadow-emerald-500/20"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Ticket...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Pay {formatCurrency(totalCost)} & Confirm</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
