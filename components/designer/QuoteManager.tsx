'use client'

import React from 'react'

export default function QuoteManager() {
  const quotes = [
    { id: 1, client: 'Ananya Rao', amount: '₹12.5L', status: 'Sent', date: '02/07/2026' },
    { id: 2, client: 'Karthik Srinivas', amount: '₹28.5L', status: 'Accepted', date: '28/06/2026' },
    { id: 3, client: 'Sneha Kulkarni', amount: '₹6.2L', status: 'Draft', date: '05/07/2026' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Quote Management</h3>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead className="text-brand-secondary border-b border-subtle/30">
            <tr>
              <th className="text-left py-2">Client</th>
              <th className="text-left py-2">Amount</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((q) => (
              <tr key={q.id} className="border-b border-subtle/20 hover:bg-white/5">
                <td className="py-3 font-bold">{q.client}</td>
                <td className="py-3">{q.amount}</td>
                <td className={`py-3 font-bold text-xs px-2 rounded w-fit ${q.status === 'Accepted' ? 'bg-brand-primary/20 text-brand-primary' : q.status === 'Sent' ? 'bg-white/20 text-white' : 'bg-white/10'}`}>{q.status}</td>
                <td className="py-3 text-brand-secondary">{q.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
