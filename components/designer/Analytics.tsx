'use client'

import React from 'react'

export default function Analytics({ expand }: { expand?: boolean }) {
  const metrics = [
    { label: 'Total Revenue', value: '₹95L', change: '+12%' },
    { label: 'Avg Project Value', value: '₹18.5L', change: '+8%' },
    { label: 'Conversion Rate', value: '34%', change: '+2%' },
    { label: 'Repeat Clients', value: '42%', change: '+5%' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Analytics</h3>
      <div className={`grid gap-4 ${expand ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2'}`}>
        {metrics.slice(0, expand ? metrics.length : 2).map((m) => (
          <div key={m.label} className="p-3 border border-subtle/30 rounded-lg">
            <div className="text-xs text-brand-secondary mb-1">{m.label}</div>
            <div className="text-2xl font-black">{m.value}</div>
            <div className="text-xs text-brand-primary mt-1">{m.change}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
