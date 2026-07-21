'use client'

import React from 'react'

export default function Moderation() {
  const items = [
    { id: 1, type: 'Review', content: 'Amazing work! Highly recommend...', status: 'Flagged', reason: 'Spam' },
    { id: 2, type: 'Portfolio Image', content: 'Modern Kitchen Remodel', status: 'Pending', reason: 'Policy Check' },
    { id: 3, type: 'Profile Bio', content: 'We specialize in luxury homes...', status: 'Approved', reason: '—' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">AI Moderation Queue</h3>
      <div className="space-y-3">
        {items.map((i) => (
          <div key={i.id} className="p-4 border border-subtle/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-semibold text-brand-primary uppercase">{i.type}</div>
              <span
                className={`text-xs font-bold px-2 py-1 rounded ${
                  i.status === 'Approved'
                    ? 'bg-brand-primary/20 text-brand-primary'
                    : i.status === 'Flagged'
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-brand-secondary'
                }`}
              >
                {i.status}
              </span>
            </div>
            <div className="text-sm text-brand-secondary mb-2">{i.content}</div>
            <div className="text-xs text-brand-secondary">Reason: {i.reason}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
