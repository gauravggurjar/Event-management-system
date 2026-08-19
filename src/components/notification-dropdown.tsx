'use client';

import React, { useState, useEffect } from 'react';
import { Bell, Check, Ticket, Calendar, Info } from 'lucide-react';
import { NotificationItem } from '@/types';
import { getNotifications, markNotificationRead } from '@/lib/storage';
import { useAuth } from '@/context/auth-context';
import Link from 'next/link';

export function NotificationDropdown() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    if (user) {
      setNotifications(getNotifications(user.id));
    }
  }, [user, isOpen]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    markNotificationRead(id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'booking':
        return <Ticket className="w-4 h-4 text-emerald-400" />;
      case 'reminder':
        return <Calendar className="w-4 h-4 text-amber-400" />;
      case 'update':
        return <Bell className="w-4 h-4 text-indigo-400" />;
      default:
        return <Info className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl glass-card border border-slate-800 p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-white text-sm">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                    {unreadCount} new
                  </span>
                )}
              </div>
              <button
                onClick={() => {
                  notifications.forEach((n) => markNotificationRead(n.id));
                  setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
                }}
                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Mark all read
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
              {notifications.length === 0 ? (
                <div className="text-center py-6 text-slate-400 text-xs">No notifications yet</div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-3 rounded-xl transition-all flex items-start gap-3 border ${
                      notif.read ? 'bg-slate-900/40 border-slate-800/60 opacity-75' : 'bg-indigo-950/30 border-indigo-500/30'
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/50 mt-0.5">
                      {getIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-semibold text-white truncate">{notif.title}</p>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">{notif.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 line-clamp-2">{notif.message}</p>
                      {notif.link && (
                        <Link
                          href={notif.link}
                          onClick={() => setIsOpen(false)}
                          className="inline-block text-[11px] font-medium text-indigo-400 hover:text-indigo-300 mt-1.5"
                        >
                          View Details &rarr;
                        </Link>
                      )}
                    </div>
                    {!notif.read && (
                      <button
                        onClick={(e) => handleMarkRead(notif.id, e)}
                        className="p-1 rounded-md text-slate-400 hover:text-indigo-400 hover:bg-slate-800"
                        title="Mark as read"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
