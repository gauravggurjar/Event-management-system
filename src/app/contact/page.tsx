'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, HelpCircle, Sparkles } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const faqs = [
    { q: 'How do I book tickets for an event?', a: 'Browse to any event page, click "Book Pass Now", choose your ticket tier and quantity, enter attendee details, and complete payment. Your digital QR ticket will be generated instantly.' },
    { q: 'Can I transfer or cancel my ticket?', a: 'Yes! You can view and manage your booked passes under "My Bookings" in your profile dropdown. Cancellations are supported up to 24 hours before event start.' },
    { q: 'How do event organizers scan QR codes?', a: 'Organizers can open their Organizer Portal on any smartphone or tablet, click "Attendee Check-In Scanner", and scan or type booking IDs to check attendees in.' },
    { q: 'What fees are charged for hosting an event?', a: 'Free events are 100% free to host forever! Paid events have a flat 2.5% platform fee with zero monthly setup charges.' },
  ];

  return (
    <div className="space-y-16 py-4">
      {/* Header */}
      <div className="p-8 sm:p-12 rounded-3xl glass-card border border-slate-800 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold">
          <MessageSquare className="w-3.5 h-3.5" /> 24/7 Support Center
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">We'd Love to Hear From You</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Have questions about hosting an event, enterprise ticket packages, or technical support? Our team responds within 2 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Contact Form Left */}
        <div className="lg:col-span-7 p-8 rounded-3xl glass-card border border-slate-800 space-y-6">
          <h3 className="text-xl font-extrabold text-white">Send Us a Message</h3>
          
          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 space-y-2 text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h4 className="font-bold text-base text-white">Message Sent Successfully!</h4>
              <p className="text-xs text-slate-300">Thank you for reaching out. A support engineer will reply to your email shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Subject *</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Organizer partnership / Support question"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your inquiry in detail..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 shadow-lg shadow-indigo-500/20"
              >
                <Send className="w-4 h-4" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Support Info Right */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
            <h3 className="text-xl font-extrabold text-white">Direct Contact</h3>
            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <Mail className="w-5 h-5 text-indigo-400" />
                <div>
                  <p className="font-semibold text-white">Support Email</p>
                  <p className="text-slate-400">support@evently.io</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <Phone className="w-5 h-5 text-purple-400" />
                <div>
                  <p className="font-semibold text-white">Organizer Hotline</p>
                  <p className="text-slate-400">+1 (800) 555-EVENT</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="font-semibold text-white">Headquarters</p>
                  <p className="text-slate-400">700 Market Street, San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* FAQ Accordion Section */}
      <div className="p-8 sm:p-12 rounded-3xl glass-card border border-slate-800 space-y-6">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-indigo-400" />
          <h2 className="text-2xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-2">
              <h4 className="font-bold text-sm text-white">{faq.q}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
