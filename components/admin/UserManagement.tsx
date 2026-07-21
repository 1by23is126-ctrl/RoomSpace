'use client'

import React from 'react'

export default function UserManagement({ limit }: { limit?: number }) {
  const users = [
    { id: 1, name: 'Sarah Chen', email: 'sarah@example.com', role: 'Designer', status: 'Active' },
    { id: 2, name: 'James M.', email: 'james@example.com', role: 'Client', status: 'Active' },
    { id: 3, name: 'Maria T.', email: 'maria@example.com', role: 'Designer', status: 'Pending' },
    { id: 4, name: 'David L.', email: 'david@example.com', role: 'Admin', status: 'Active' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">User Management</h3>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead className="text-brand-secondary border-b border-subtle/30">
            <tr>
              <th className="text-left py-2">Name</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Role</th>
              <th className="text-left py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.slice(0, limit).map((u) => (
              <tr key={u.id} className="border-b border-subtle/20 hover:bg-white/5">
                <td className="py-3 font-bold">{u.name}</td>
                <td className="py-3 text-brand-secondary text-xs">{u.email}</td>
                <td className="py-3 text-xs font-semibold">{u.role}</td>
                <td className="py-3">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      u.status === 'Active' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/20 text-white'
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
