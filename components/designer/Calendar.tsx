'use client'

import React from 'react'

export default function Calendar() {
  const days = Array.from({ length: 28 }, (_, i) => ({
    date: i + 1,
    hasEvent: Math.random() > 0.7,
  }))

  return (
    <div className="p-4 rounded-2xl border border-subtle bg-brand-bg/20">
      <h4 className="font-black text-lg mb-4">Calendar</h4>
      <div className="grid grid-cols-7 gap-1">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => (
          <div key={d} className="text-center text-xs font-bold text-brand-secondary py-1">
            {d}
          </div>
        ))}
        {days.map((d) => (
          <div
            key={d.date}
            className={`h-8 flex items-center justify-center text-xs rounded-lg cursor-pointer ${
              d.hasEvent ? 'bg-brand-primary text-brand-bg font-bold' : 'hover:bg-white/10'
            }`}
          >
            {d.date}
          </div>
        ))}
      </div>
    </div>
  )
}
