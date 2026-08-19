'use client';

import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

interface DataPoint {
  month: string;
  revenue: number;
  bookings: number;
}

const defaultData: DataPoint[] = [
  { month: 'Jan', revenue: 4200, bookings: 45 },
  { month: 'Feb', revenue: 6800, bookings: 72 },
  { month: 'Mar', revenue: 9500, bookings: 110 },
  { month: 'Apr', revenue: 14200, bookings: 165 },
  { month: 'May', revenue: 18900, bookings: 210 },
  { month: 'Jun', revenue: 24500, bookings: 280 },
  { month: 'Jul', revenue: 31000, bookings: 340 },
  { month: 'Aug', revenue: 48500, bookings: 490 },
];

export function RevenueChart({ data = defaultData }: { data?: DataPoint[] }) {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              borderColor: '#334155',
              borderRadius: '12px',
              color: '#f8fafc',
              fontSize: '12px',
            }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#6366f1"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#revenueGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
