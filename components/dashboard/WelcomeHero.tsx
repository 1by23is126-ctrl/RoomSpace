'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, CheckCircle2, Home } from 'lucide-react'

export default function WelcomeHero() {
  const getTimeGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-8 rounded-3xl border border-subtle bg-gradient-to-br from-brand-bg/60 to-brand-bg/30 backdrop-blur-sm overflow-hidden relative"
    >
      {/* Animated background accent */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative z-10">
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black mb-2"
          >
            {getTimeGreeting()} 👋
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-brand-secondary text-lg"
          >
            Continue managing your interior project
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Current Project Card */}
          <div className="p-6 rounded-2xl border border-subtle/40 bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-brand-primary/20">
                  <Home size={20} className="text-brand-primary" />
                </div>
                <div>
                  <div className="text-sm text-brand-secondary">Current Project</div>
                  <div className="text-lg font-bold">Loft Renovation</div>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-brand-secondary">Designer</span>
                <span className="font-semibold">Studio Marrow</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-secondary">Stage</span>
                <span className="font-semibold">In Progress</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-secondary">Expected Completion</span>
                <span className="font-semibold">Aug 12, 2026</span>
              </div>
            </div>
          </div>

          {/* Progress & Timeline Card */}
          <div className="p-6 rounded-2xl border border-subtle/40 bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/20">
                  <CheckCircle2 size={20} className="text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm text-brand-secondary">Progress</div>
                  <div className="text-lg font-bold">75% Complete</div>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-brand-primary to-emerald-400 rounded-full"
                />
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CalendarDays size={16} className="text-brand-primary" />
                <span className="text-brand-secondary">Next milestone in <span className="font-semibold text-brand-white">3 days</span></span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next Meeting CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 flex flex-wrap gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-brand-primary text-brand-bg font-bold rounded-xl hover:opacity-90 transition-opacity"
          >
            View Timeline
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 border border-brand-primary text-brand-primary font-bold rounded-xl hover:bg-brand-primary/10 transition-colors"
          >
            Next Meeting
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  )
}
