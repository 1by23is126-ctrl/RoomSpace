'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const tiers = [
  { label: '₹6L – ₹12L', hint: '1–2 BHK Apartment', fill: '35%' },
  { label: '₹12L – ₹25L', hint: '2–3 BHK Home', fill: '60%' },
  { label: '₹25L – ₹50L', hint: '3+ BHK Villa', fill: '85%' },
  { label: '₹50L+', hint: 'Luxury & Commercial', fill: '100%' },
]

export default function BudgetEstimator() {
  return (
    <section className="py-32 px-6 md:px-12 border-t border-subtle" id="budget">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="relative rounded-3xl border border-subtle bg-gradient-to-br from-brand-primary/10 via-brand-bg to-brand-bg p-10 md:p-20 overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: headline + CTA */}
            <div className="relative">
              <h2 className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-6">
                WHAT&apos;S YOUR
                <br />
                <span className="text-brand-primary">BUDGET?</span>
              </h2>
              <p className="text-brand-secondary text-lg max-w-md mb-12">
                Tell us your range and we&apos;ll match you with a design plan that actually fits it — no surprise line items.
              </p>

              <motion.button
                whileHover={{ scale: 1.03, rotate: 0 }}
                whileTap={{ scale: 0.97 }}
                className="relative z-10 -rotate-2 md:absolute md:-bottom-4 md:left-6 px-8 py-4 bg-brand-primary text-brand-bg font-black text-lg uppercase tracking-wider rounded-xl flex items-center gap-3 shadow-2xl hover:opacity-90 transition-opacity"
              >
                Estimate My Budget
                <ArrowRight size={20} />
              </motion.button>
            </div>

            {/* Right: fake budget tier bars */}
            <div className="flex flex-col gap-5 pt-4">
              {tiers.map((tier, i) => (
                <motion.div
                  key={tier.label}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: -4 }}
                  className="group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm md:text-base font-bold">{tier.label}</span>
                    <span className="text-xs text-brand-secondary uppercase tracking-wider">
                      {tier.hint}
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-brand-white/5 overflow-hidden border border-subtle">
                    <div
                      className="h-full rounded-full bg-brand-primary/70 group-hover:bg-brand-primary transition-colors"
                      style={{ width: tier.fill }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
