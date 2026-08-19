'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Calendar, PlusCircle, User, Moon, Sun, Menu, X, ShieldAlert, LayoutDashboard, Ticket, LogOut, RefreshCw } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useTheme } from '@/context/theme-context';
import { NotificationDropdown } from './notification-dropdown';
import { UserRole } from '@/types';

export function Navbar() {
  const pathname = usePathname();
  const { user, currentRole, setRole, logout, resetDemoData } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Events', href: '/events' },
    { name: 'Categories', href: '/categories' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const roleColors: Record<UserRole, string> = {
    user: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    organizer: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    admin: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  };

  const roleLabels: Record<UserRole, string> = {
    user: 'Attendee Mode',
    organizer: 'Organizer Mode',
    admin: 'Admin Mode',
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Event<span className="text-gradient">ly</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-200/70 dark:bg-slate-900/60 p-1.5 rounded-full border border-slate-300/80 dark:border-slate-800/80">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-300/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Role Switcher */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Quick Role Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md transition-all ${roleColors[currentRole]}`}
                title="Switch Role Preview"
              >
                <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                <span>{roleLabels[currentRole]}</span>
              </button>

              {roleMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setRoleMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl glass-card border border-slate-800 p-2 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-3 py-2 text-[11px] font-semibold uppercase text-slate-400 border-b border-slate-800">
                      Switch Active Role
                    </div>
                    <div className="space-y-1 mt-1">
                      <button
                        onClick={() => {
                          setRole('user');
                          setRoleMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          currentRole === 'user' ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <User className="w-4 h-4 text-emerald-400" />
                        <span>Attendee Mode</span>
                      </button>

                      <button
                        onClick={() => {
                          setRole('organizer');
                          setRoleMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          currentRole === 'organizer' ? 'bg-amber-600/20 text-amber-400' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <LayoutDashboard className="w-4 h-4 text-amber-400" />
                        <span>Organizer Mode</span>
                      </button>

                      <button
                        onClick={() => {
                          setRole('admin');
                          setRoleMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          currentRole === 'admin' ? 'bg-rose-600/20 text-rose-400' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <ShieldAlert className="w-4 h-4 text-rose-400" />
                        <span>Admin Mode</span>
                      </button>
                    </div>

                    <div className="border-t border-slate-800 mt-2 pt-2">
                      <button
                        onClick={resetDemoData}
                        className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
                        title="Reset state to initial demo events"
                      >
                        <RefreshCw className="w-3 h-3" />
                        Reset Demo Data
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Notifications Dropdown */}
            <NotificationDropdown />

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-slate-800/80 transition-colors"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-500" />}
            </button>

            {/* Create Event Button */}
            <Link
              href="/create-event"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-medium text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Event</span>
            </Link>

            {/* User Profile / Dashboard Menu */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 p-1 rounded-full border border-slate-800 hover:border-indigo-500/50 transition-colors"
                  >
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                  </button>

                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                      <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-card border border-slate-800 p-2 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                        <div className="px-3 py-2 border-b border-slate-800">
                          <p className="text-xs font-semibold text-white">{user.name}</p>
                          <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                        </div>
                        <div className="space-y-1 mt-1">
                          <Link
                            href="/profile"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-slate-800 transition-colors"
                          >
                            <User className="w-4 h-4 text-indigo-400" />
                            My Profile
                          </Link>

                          <Link
                            href="/my-bookings"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-slate-800 transition-colors"
                          >
                            <Ticket className="w-4 h-4 text-emerald-400" />
                            My Booked Tickets
                          </Link>

                          {currentRole === 'organizer' && (
                            <Link
                              href="/organizer"
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-slate-800 transition-colors"
                            >
                              <LayoutDashboard className="w-4 h-4 text-amber-400" />
                              Organizer Dashboard
                            </Link>
                          )}

                          {currentRole === 'admin' && (
                            <Link
                              href="/admin"
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-slate-800 transition-colors"
                            >
                              <ShieldAlert className="w-4 h-4 text-rose-400" />
                              Admin Dashboard
                            </Link>
                          )}
                        </div>

                        <div className="border-t border-slate-800 mt-2 pt-1">
                          <button
                            onClick={() => {
                              logout();
                              setUserMenuOpen(false);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl border border-slate-700 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors"
                >
                  Sign In
                </Link>
              )}
            </div>

          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <NotificationDropdown />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-300 hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-card border-b border-slate-800 px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top-4">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium ${
                  pathname === link.href ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="border-t border-slate-800 pt-3 space-y-3">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs text-slate-400 font-medium">Role Preview:</span>
              <div className="flex gap-1">
                {(['user', 'organizer', 'admin'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`px-2.5 py-1 rounded-lg text-xs capitalize ${
                      currentRole === r ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {currentRole === 'organizer' && (
              <Link
                href="/organizer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/10 text-amber-400 text-sm font-medium"
              >
                <LayoutDashboard className="w-4 h-4" /> Organizer Dashboard
              </Link>
            )}

            {currentRole === 'admin' && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 text-rose-400 text-sm font-medium"
              >
                <ShieldAlert className="w-4 h-4" /> Admin Dashboard
              </Link>
            )}

            <Link
              href="/create-event"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium"
            >
              <PlusCircle className="w-4 h-4" /> Create Event
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
