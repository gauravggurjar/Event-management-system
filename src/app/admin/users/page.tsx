'use client';

import React, { useState, useEffect } from 'react';
import { Search, UserCheck, ShieldAlert, UserX, Check, Lock } from 'lucide-react';
import { getUsers, updateUserStatus, updateUserRole } from '@/lib/storage';
import { User, UserRole } from '@/types';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const handleToggleStatus = (userId: string, currentStatus: string) => {
    const next = currentStatus === 'active' ? 'deactivated' : 'active';
    updateUserStatus(userId, next as any);
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, status: next as any } : u)));
  };

  const handleRoleChange = (userId: string, newRole: UserRole) => {
    updateUserRole(userId, newRole);
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)));
  };

  const filteredUsers = users.filter((u) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-8 py-4">
      <div className="p-8 rounded-3xl glass-card border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">Platform User Management</h1>
          <p className="text-xs text-slate-300">View user accounts, adjust roles, and activate or suspend permissions.</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email or role..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500"
          />
        </div>
      </div>

      <div className="p-8 rounded-3xl glass-card border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">User Profile</th>
                <th className="p-3">Email Address</th>
                <th className="p-3">Role</th>
                <th className="p-3">Joined Date</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-900/40">
                  <td className="p-3 flex items-center gap-3">
                    <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-xl object-cover" />
                    <div>
                      <p className="font-bold text-white">{u.name}</p>
                      <p className="text-[10px] text-slate-400">ID: {u.id}</p>
                    </div>
                  </td>
                  <td className="p-3 font-medium text-slate-300">{u.email}</td>
                  <td className="p-3">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                      className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-semibold capitalize text-indigo-300"
                    >
                      <option value="user">User / Attendee</option>
                      <option value="organizer">Organizer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="p-3 font-mono text-slate-400">{u.createdAt}</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold capitalize ${
                      u.status === 'active'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleToggleStatus(u.id, u.status)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                        u.status === 'active'
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                      }`}
                    >
                      {u.status === 'active' ? 'Deactivate' : 'Activate Account'}
                    </button>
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
