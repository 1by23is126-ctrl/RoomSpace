'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { X, Star } from 'lucide-react'
import { Firm } from '@/data/firms'

interface CompareModalProps {
  firms: Firm[]
  onClose: () => void
}

const rows: { label: string; render: (firm: Firm) => React.ReactNode }[] = [
  {
    label: 'Rating',
    render: (firm) => (
      <span className="flex items-center gap-1.5 justify-center">
        <Star size={14} className="fill-brand-primary text-brand-primary" />
        {firm.rating} <span className="text-brand-secondary">({firm.reviews})</span>
      </span>
    ),
  },
  { label: 'Completed Projects', render: (firm) => firm.completedProjects },
  { label: 'Starting Budget', render: (firm) => firm.startingBudget },
  { label: 'Timeline', render: (firm) => firm.timeline },
  { label: 'Team Size', render: (firm) => firm.teamSize },
  { label: 'Location', render: (firm) => firm.location },
  { label: 'Styles', render: (firm) => firm.styles.join(', ') },
  { label: 'Awards', render: (firm) => (firm.awards.length > 0 ? firm.awards.join(', ') : '—') },
]

export default function CompareModal({ firms, onClose }: CompareModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-brand-bg border border-subtle rounded-3xl p-6 md:p-10 max-w-5xl w-full max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            QUICK <span className="text-brand-primary">COMPARE</span>
          </h2>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full border border-subtle hover:border-brand-primary/50 transition-colors"
            aria-label="Close compare"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr>
                <th className="text-left text-xs uppercase tracking-wider text-brand-secondary font-semibold pb-4 pr-4 w-40">
                  &nbsp;
                </th>
                {firms.map((firm) => (
                  <th key={firm.id} className="text-left pb-4 px-4 border-b border-subtle">
                    <span className="text-lg md:text-xl font-black">{firm.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-subtle">
                  <td className="py-4 pr-4 text-xs uppercase tracking-wider text-brand-secondary font-semibold whitespace-nowrap">
                    {row.label}
                  </td>
                  {firms.map((firm) => (
                    <td key={firm.id} className="py-4 px-4 text-sm font-medium text-center">
                      {row.render(firm)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  )
}
