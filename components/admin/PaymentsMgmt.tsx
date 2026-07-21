'use client'

import React from 'react'

export default function PaymentsMgmt() {
  const transactions = [
    { id: 1, firm: 'Studio Marrow', amount: '₹3.5L', status: 'Completed', date: '07/03/2026' },
    { id: 2, firm: 'Casa Nine Design', amount: '₹2.2L', status: 'Completed', date: '07/02/2026' },
    { id: 3, firm: 'Urban Nest Interiors', amount: '₹4.5L', status: 'Pending', date: '07/01/2026' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Payments & Payouts</h3>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead className="text-brand-secondary border-b border-subtle/30">
            <tr>
              <th className="text-left py-2">Firm</th>
              <th className="text-left py-2">Amount</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="border-b border-subtle/20 hover:bg-white/5">
                <td className="py-3 font-bold">{t.firm}</td>
                <td className="py-3 font-bold">{t.amount}</td>
                <td className="py-3">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      t.status === 'Completed' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/20 text-white'
                    }`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="py-3 text-brand-secondary text-xs">{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
