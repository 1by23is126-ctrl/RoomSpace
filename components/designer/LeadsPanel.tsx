'use client'

import React from 'react'

export default function LeadsPanel({ expand }: { expand?: boolean }) {
  const leads = [
    { id: 1, name: 'Ananya Rao', project: '2 BHK - Indiranagar', status: 'Hot', budget: '₹12L' },
    { id: 2, name: 'Karthik Srinivas', project: '3 BHK Villa - Sarjapur', status: 'Warm', budget: '₹25L' },
    { id: 3, name: 'Sneha Kulkarni', project: 'Kitchen Reno - Whitefield', status: 'Follow Up', budget: '₹6L' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Leads</h3>
      <div className="space-y-3">
        {leads.slice(0, expand ? leads.length : 3).map((l) => (
          <div key={l.id} className="flex items-center justify-between p-3 border border-subtle/30 rounded-lg">
            <div>
              <div className="font-bold">{l.name}</div>
              <div className="text-xs text-brand-secondary">{l.project}</div>
            </div>
            <div className="flex gap-3 items-center">
              <span className={`text-xs font-bold px-2 py-1 rounded ${l.status === 'Hot' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/10'}`}>
                {l.status}
              </span>
              <div className="font-bold">{l.budget}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
