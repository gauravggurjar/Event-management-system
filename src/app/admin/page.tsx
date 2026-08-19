'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldAlert, Users, Calendar, DollarSign, Activity, CheckCircle, UserCheck, AlertTriangle } from 'lucide-react';
import { getUsers, getEvents, getBookings } from '@/lib/storage';
import { User, EventItem, Booking } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { RevenueChart } from '@/components/charts/revenue-chart';
import { CategoryPieChart } from '@/components/charts/category-pie-chart';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    setUsers(getUsers());
    setEvents(getEvents());
    setBookings(getBookings());
  }, []);

  const totalPlatformRevenue = bookings.reduce((sum, b) => (b.status !== 'cancelled' ? sum + b.totalAmount : sum), 0);

  return (
    <div className="space-y-8 py-4">
      {/* Header */}
      <div className="p-8 rounded-3xl glass-card border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4" /> Platform Control Center
          </div>
          <h1 className="text-3xl font-black text-white">Super Admin Dashboard</h1>
          <p className="text-xs text-slate-300">Global user management, platform events moderation & financial metrics.</p>
        </div>
      </div>

      {/* Nav Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800">
        <Link href="/admin" className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">Overview</Link>
        <Link href="/admin/users" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white">User Management ({users.length})</Link>
        <Link href="/admin/events" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white">Event Moderation ({events.length})</Link>
        <Link href="/admin/bookings" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white">Global Bookings ({bookings.length})</Link>
        <Link href="/admin/analytics" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white">System Analytics</Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <DollarSign className="w-6 h-6 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-bold">+24.5%</span>
          </div>
          <p className="text-2xl font-black text-white">{formatCurrency(totalPlatformRevenue)}</p>
          <p className="text-xs text-slate-400 font-medium">Gross Platform Revenue</p>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <Users className="w-6 h-6 text-indigo-400" />
            <span className="text-xs text-indigo-400 font-bold">Active</span>
          </div>
          <p className="text-2xl font-black text-white">{users.length}</p>
          <p className="text-xs text-slate-400 font-medium">Registered Platform Users</p>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <Calendar className="w-6 h-6 text-purple-400" />
            <span className="text-xs text-purple-400 font-bold">Live</span>
          </div>
          <p className="text-2xl font-black text-white">{events.length}</p>
          <p className="text-xs text-slate-400 font-medium">Published Events Catalog</p>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <Activity className="w-6 h-6 text-rose-400" />
            <span className="text-xs text-emerald-400 font-bold">99.9% Health</span>
          </div>
          <p className="text-2xl font-black text-white">{bookings.length}</p>
          <p className="text-xs text-slate-400 font-medium">Total Processed Bookings</p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white">Platform Gross Transaction Volume</h3>
          <RevenueChart />
        </div>

        <div className="lg:col-span-4 p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white">Event Category Breakdown</h3>
          <CategoryPieChart />
        </div>
      </div>
    </div>
  );
}
