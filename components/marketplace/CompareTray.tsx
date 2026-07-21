'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Layers, X } from 'lucide-react'
import { Firm } from '@/data/firms'

interface CompareTrayProps {
  firms: Firm[]
  onRemove: (id: string) => void
  onClear: () => void
  onOpenCompare: () => void
}

export default function CompareTray({ firms, onRemove, onClear, onOpenCompare }: CompareTrayProps) {
  return (
    <motion.div
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 120, opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl"
    >
      <div className="flex items-center gap-4 bg-brand-bg border border-brand-primary/40 rounded-2xl px-5 py-4 shadow-2xl">
        <div className="flex items-center gap-2 shrink-0">
          <Layers size={18} className="text-brand-primary" />
          <span className="text-sm font-bold hidden sm:inline">Compare</span>
        </div>

        <div className="flex items-center gap-2 flex-1 overflow-x-auto scrollbar-hide">
          {firms.map((firm) => (
            <div
              key={firm.id}
              className="shrink-0 flex items-center gap-2 bg-brand-white/5 border border-subtle rounded-full pl-3 pr-1.5 py-1.5"
            >
              <span className="text-xs font-semibold whitespace-nowrap">{firm.name}</span>
              <button
                onClick={() => onRemove(firm.id)}
                className="p-1 rounded-full hover:bg-brand-primary/20 transition-colors"
                aria-label={`Remove ${firm.name}`}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onClear}
            className="text-xs text-brand-secondary hover:text-brand-white transition-colors px-2"
          >
            Clear
          </button>
          <button
            onClick={onOpenCompare}
            className="text-xs font-bold uppercase tracking-wider bg-brand-primary text-brand-bg px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
          >
            Compare ({firms.length})
          </button>
        </div>
      </div>
    </motion.div>
  )
}
