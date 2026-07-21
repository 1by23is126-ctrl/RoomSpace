'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, AlertCircle } from 'lucide-react'

export default function BudgetOverview() {
  const totalBudget = 2850000 // ₹28.5L in rupees
  const paid = 2137500 // ₹21.375L in rupees
  const remaining = totalBudget - paid

  const paidPercentage = (paid / totalBudget) * 100

  const installments = [
    { phase: 'Phase 1', amount: '₹7.125L', date: 'Paid - Jun 15', status: 'completed' },
    { phase: 'Phase 2', amount: '₹7.125L', date: 'Paid - Jul 20', status: 'completed' },
    { phase: 'Phase 3', amount: '₹7.125L', date: 'Due - Aug 12', status: 'upcoming' },
    { phase: 'Final', amount: '₹7.125L', date: 'Due - Sep 1', status: 'upcoming' },
  ]

  const formatCurrency = (rupees: number) => {
    const lakhs = rupees / 100000
    return `₹${lakhs.toFixed(1)}L`
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="p-6 rounded-2xl border border-subtle bg-brand-bg/30"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-black">Budget Overview</h3>
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="p-2 rounded-lg bg-brand-primary/20"
        >
          <TrendingUp size={20} className="text-brand-primary" />
        </motion.div>
      </div>

      {/* Main Budget Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4 mb-6"
      >
        <div className="p-4 rounded-xl border border-subtle/30 bg-white/5">
          <div className="text-xs text-brand-secondary mb-2">Total Budget</div>
          <div className="text-2xl font-black">{formatCurrency(totalBudget)}</div>
        </div>
        <div className="p-4 rounded-xl border border-subtle/30 bg-white/5">
          <div className="text-xs text-brand-secondary mb-2">Paid</div>
          <div className="text-2xl font-black">{formatCurrency(paid)}</div>
        </div>
        <div className="p-4 rounded-xl border border-subtle/30 bg-white/5">
          <div className="text-xs text-brand-secondary mb-2">Remaining</div>
          <div className="text-2xl font-black">{formatCurrency(remaining)}</div>
        </div>
      </motion.div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <div className="flex justify-between text-sm mb-2">
          <span className="text-brand-secondary">Payment Progress</span>
          <span className="font-bold">{paidPercentage.toFixed(0)}%</span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${paidPercentage}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="h-full bg-brand-primary rounded-full"
          />
        </div>
      </motion.div>

      {/* Installment Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h4 className="font-bold text-sm mb-4 text-brand-secondary">Payment Timeline</h4>
        <div className="space-y-3">
          {installments.map((inst, idx) => (
            <motion.div
              key={inst.phase}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * idx }}
              className="flex items-center justify-between p-3 rounded-lg border border-subtle/20 bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div>
                <div className="font-semibold text-sm">{inst.phase}</div>
                <div className="text-xs text-brand-secondary">{inst.date}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="font-bold text-sm">{inst.amount}</div>
                {inst.status === 'completed' ? (
                  <motion.div className="w-2 h-2 rounded-full bg-white/40" />
                ) : (
                  <motion.div
                    className="w-2 h-2 rounded-full bg-brand-primary"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  )
}
