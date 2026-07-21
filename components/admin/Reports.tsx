'use client'

import React from 'react'

export default function Reports() {
  const reports = [
    { id: 1, name: 'Monthly Revenue Report', date: 'Jul 1', status: 'Ready', size: '2.3 MB' },
    { id: 2, name: 'User Growth Analysis', date: 'Jun 30', status: 'Ready', size: '1.8 MB' },
    { id: 3, name: 'Firm Performance', date: 'Jun 29', status: 'Generating', size: '—' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Reports</h3>
      <div className="space-y-3">
        {reports.map((r) => (
          <div key={r.id} className="p-4 border border-subtle/30 rounded-lg flex items-center justify-between">
            <div>
              <div className="font-bold">{r.name}</div>
              <div className="text-xs text-brand-secondary">{r.date}</div>
            </div>
            <div className="flex gap-4 items-center">
              <span className={`text-xs font-bold px-2 py-1 rounded ${r.status === 'Ready' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/20 text-white'}`}>{r.status}</span>
              <div className="text-sm">{r.size}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
