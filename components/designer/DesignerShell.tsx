'use client'

import React, { useState } from 'react'
import LeadsPanel from './LeadsPanel'
import ProjectPipeline from './ProjectPipeline'
import Calendar from './Calendar'
import QuoteManager from './QuoteManager'
import TeamAssignments from './TeamAssignments'
import ClientChat from './ClientChat'
import AIProposalGen from './AIProposalGen'
import Analytics from './Analytics'

export default function DesignerShell() {
  const [view, setView] = useState('overview')

  const tabs = ['Overview', 'Leads', 'Pipeline', 'Quotes', 'Team', 'Chat', 'Analytics']

  return (
    <div className="px-6 md:px-12 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-black mb-6">Designer Studio</h1>
        <div className="flex gap-2 overflow-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setView(t.toLowerCase())}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                view === t.toLowerCase()
                  ? 'bg-brand-primary text-brand-bg'
                  : 'border border-subtle text-brand-secondary hover:border-brand-primary/50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-3 space-y-6">
          {view === 'overview' && (
            <>
              <LeadsPanel /> <ProjectPipeline /> <Analytics />
            </>
          )}
          {view === 'leads' && <LeadsPanel expand />}
          {view === 'pipeline' && <ProjectPipeline expand />}
          {view === 'quotes' && <QuoteManager />}
          {view === 'team' && <TeamAssignments />}
          {view === 'chat' && <ClientChat />}
          {view === 'analytics' && <Analytics expand />}
        </div>

        <aside className="md:col-span-1 sticky top-20 space-y-6">
          <Calendar />
          <AIProposalGen />
        </aside>
      </div>
    </div>
  )
}
