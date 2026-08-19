'use client';

import React from 'react';
import { RevenueChart } from '@/components/charts/revenue-chart';
import { CategoryPieChart } from '@/components/charts/category-pie-chart';
import { TrendingUp, DollarSign, Users, Award } from 'lucide-react';

export default function OrganizerAnalyticsPage() {
  return (
    <div className="space-y-8 py-4">
      <div className="p-8 rounded-3xl glass-card border border-slate-800">
        <h1 className="text-3xl font-black text-white">Organizer Sales Analytics</h1>
        <p className="text-xs text-slate-300">Detailed financial metrics, category breakdown, and monthly growth trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white">Monthly Ticket Revenue ($)</h3>
          <RevenueChart />
        </div>

        <div className="lg:col-span-4 p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white">Ticket Sales Distribution</h3>
          <CategoryPieChart />
        </div>
      </div>
    </div>
  );
}
