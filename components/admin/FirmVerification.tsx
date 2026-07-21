'use client'

import React from 'react'

export default function FirmVerification({ limit }: { limit?: number }) {
  const firms = [
    { id: 1, name: 'Atelier Voss', status: 'Verified', score: 98, date: 'Jul 1' },
    { id: 2, name: 'Studio Minimal', status: 'Pending', score: 0, date: 'Jul 3' },
    { id: 3, name: 'Design Hub', status: 'Verified', score: 95, date: 'Jun 28' },
    { id: 4, name: 'Creative Inc.', status: 'Under Review', score: 0, date: 'Jul 5' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Firm Verification</h3>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead className="text-brand-secondary border-b border-subtle/30">
            <tr>
              <th className="text-left py-2">Firm</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Score</th>
              <th className="text-left py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {firms.slice(0, limit).map((f) => (
              <tr key={f.id} className="border-b border-subtle/20 hover:bg-white/5">
                <td className="py-3 font-bold">{f.name}</td>
                <td className="py-3">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      f.status === 'Verified'
                        ? 'bg-brand-primary/20 text-brand-primary'
                        : f.status === 'Pending'
                        ? 'bg-white/20 text-white'
                        : 'bg-white/10 text-brand-secondary'
                    }`}
                  >
                    {f.status}
                  </span>
                </td>
                <td className="py-3">{f.score > 0 ? `${f.score}%` : '—'}</td>
                <td className="py-3 text-brand-secondary text-xs">{f.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
