'use client'

import React, { useState } from 'react'

export default function AIProposalGen() {
  const [open, setOpen] = useState(false)
  const [generating, setGenerating] = useState(false)

  function generate() {
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
      alert('Proposal generated! Check your downloads.')
    }, 1500)
  }

  return (
    <div className="p-4 rounded-2xl border border-subtle bg-brand-bg/20">
      <div className="flex items-center justify-between mb-3">
        <h5 className="font-black">AI Proposals</h5>
        <button onClick={() => setOpen(!open)} className="text-sm text-brand-secondary">
          {open ? 'Close' : 'Open'}
        </button>
      </div>

      {open ? (
        <div className="space-y-3">
          <p className="text-sm text-brand-secondary">Generate a professional proposal in seconds.</p>
          <button
            onClick={generate}
            disabled={generating}
            className="w-full px-4 py-3 bg-brand-primary text-brand-bg rounded-lg font-bold disabled:opacity-50"
          >
            {generating ? 'Generating...' : 'Generate Proposal'}
          </button>
        </div>
      ) : (
        <div className="text-xs text-brand-secondary">Click to generate AI-powered proposals.</div>
      )}
    </div>
  )
}
