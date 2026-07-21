'use client'

import React from 'react'

export default function PaymentsTracker() {
  const invoices = [
    { id: 1, client: 'Rahul Kumar', amount: '₹84K', status: 'Due' },
    { id: 2, client: 'Priya Singh', amount: '₹56K', status: 'Paid' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-xl font-black">Payments & Invoices</h4>
        <div className="text-sm text-brand-secondary">Overview</div>
      </div>

      <div className="space-y-3">
        {invoices.map((i) => (
          <div key={i.id} className="flex items-center justify-between">
            <div>
              <div className="font-bold">{i.client}</div>
              <div className="text-xs text-brand-secondary">{i.status}</div>
            </div>
            <div className="font-black">{i.amount}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
