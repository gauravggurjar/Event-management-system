'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '@/types';
import { getUsers, initializeData, resetToDemoData as resetData } from '@/lib/storage';

interface AuthContextType {
  user: User | null;
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  login: (email: string, role?: UserRole) => void;
  logout: () => void;
  updateProfile: (updatedData: Partial<User>) => void;
  resetDemoData: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<UserRole>('user');

  useEffect(() => {
    initializeData();
    const users = getUsers();
    const defaultUser = users.find((u) => u.role === 'user') || users[0];
    if (defaultUser) {
      setUser(defaultUser);
      setCurrentRole(defaultUser.role);
    }
  }, []);

  const setRole = (role: UserRole) => {
    setCurrentRole(role);
    const users = getUsers();
    const matchingUser = users.find((u) => u.role === role) || {
      id: `usr-${role}`,
      name: role === 'admin' ? 'Sarah Connor (Admin)' : role === 'organizer' ? 'Elena Rostova (Organizer)' : 'Alex Rivera (Attendee)',
      email: `${role}@evently.io`,
      role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      status: 'active',
      createdAt: '2025-01-01',
    };
    setUser(matchingUser as User);
  };

  const login = (email: string, role: UserRole = 'user') => {
    const users = getUsers();
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setUser(existing);
      setCurrentRole(existing.role);
    } else {
      const newUser: User = {
        id: `usr-${Date.now()}`,
        name: email.split('@')[0],
        email,
        role,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUser(newUser);
      setCurrentRole(role);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updatedData };
    setUser(updated);
  };

  const resetDemoData = () => {
    resetData();
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{ user, currentRole, setRole, login, logout, updateProfile, resetDemoData }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
