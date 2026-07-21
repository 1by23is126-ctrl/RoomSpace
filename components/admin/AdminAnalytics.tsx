'use client'

import React from 'react'

export default function AdminAnalytics({ expand }: { expand?: boolean }) {
  const metrics = [
    { label: 'Total GMV', value: '₹4.56Cr', change: '+28%' },
    { label: 'Active Users', value: '847', change: '+12%' },
    { label: 'Verified Firms', value: '234', change: '+8%' },
    { label: 'Avg Order Value', value: '₹2.18L', change: '+5%' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Platform Analytics</h3>
      <div className={`grid gap-4 ${expand ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2'}`}>
        {metrics.slice(0, expand ? metrics.length : 2).map((m) => (
          <div key={m.label} className="p-4 border border-subtle/30 rounded-lg">
            <div className="text-xs text-brand-secondary mb-1">{m.label}</div>
            <div className="text-2xl font-black">{m.value}</div>
            <div className="text-xs text-brand-primary mt-1">{m.change}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
