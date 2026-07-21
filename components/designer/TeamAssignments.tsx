'use client'

import React from 'react'

export default function TeamAssignments() {
  const assignments = [
    { id: 1, name: 'Alex J.', projects: 3, role: 'Designer', status: 'Active' },
    { id: 2, name: 'Jordan K.', projects: 2, role: 'Lead Designer', status: 'Active' },
    { id: 3, name: 'Casey M.', projects: 4, role: 'Consultant', status: 'Active' },
  ]

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Team Assignments</h3>
      <div className="space-y-3">
        {assignments.map((a) => (
          <div key={a.id} className="p-4 border border-subtle/30 rounded-lg flex items-center justify-between">
            <div>
              <div className="font-bold">{a.name}</div>
              <div className="text-xs text-brand-secondary">{a.role}</div>
            </div>
            <div className="text-right">
              <div className="text-lg font-black">{a.projects}</div>
              <div className="text-xs text-brand-secondary">Projects</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
