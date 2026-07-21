'use client'

import React from 'react'

export default function ProjectPipeline({ expand }: { expand?: boolean }) {
  const stages = [
    { name: 'Discovery', count: 2, color: 'from-brand-primary/20' },
    { name: 'Design', count: 4, color: 'from-brand-primary/20' },
    { name: 'Approval', count: 3, color: 'from-brand-primary/20' },
    { name: 'Execution', count: 5, color: 'from-brand-primary/20' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Project Pipeline</h3>
      <div className={`grid gap-4 ${expand ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 md:grid-cols-4'}`}>
        {stages.map((s) => (
          <div key={s.name} className={`p-4 rounded-lg bg-gradient-to-br ${s.color} border border-subtle/20`}>
            <div className="text-sm text-brand-secondary mb-1">{s.name}</div>
            <div className="text-3xl font-black">{s.count}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
