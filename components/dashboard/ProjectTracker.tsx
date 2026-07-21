'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, User, Zap } from 'lucide-react'

export default function ProjectTracker() {
  const projects = [
    {
      id: 1,
      name: 'Loft Renovation',
      progress: 75,
      stage: 'Interior Work',
      milestone: 'Final Touches',
      designer: 'Studio Marrow',
      completion: 'Aug 12',
      status: 'On Track',
    },
    {
      id: 2,
      name: 'Kitchen Remodel',
      progress: 40,
      stage: 'Planning & Design',
      milestone: 'Material Selection',
      designer: 'Casa Nine Design',
      completion: 'Sep 1',
      status: 'In Progress',
    },
    {
      id: 3,
      name: 'Office Refresh',
      progress: 20,
      stage: 'Concept Development',
      milestone: 'Design Approval',
      designer: 'Urban Nest Interiors',
      completion: 'Oct 15',
      status: 'Starting',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="p-6 rounded-2xl border border-subtle bg-brand-bg/30"
    >
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-2xl font-black">Project Timeline</h4>
        <motion.div
          whileHover={{ rotate: 10 }}
          className="p-2 rounded-lg bg-brand-primary/20"
        >
          <Zap size={20} className="text-brand-primary" />
        </motion.div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-5"
      >
        {projects.map((p) => (
          <motion.div
            key={p.id}
            variants={itemVariants}
            whileHover={{ x: 4 }}
            className="p-5 rounded-xl border border-subtle/30 bg-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h5 className="font-bold text-lg">{p.name}</h5>
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    className="text-xs font-bold text-brand-primary"
                  >
                    {p.status}
                  </motion.span>
                </div>
                <div className="text-sm text-brand-secondary">{p.stage}</div>
              </div>
              <div className="text-right">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl font-black text-brand-primary"
                >
                  {p.progress}%
                </motion.div>
              </div>
            </div>

            {/* Progress Bar with Animation */}
            <div className="mb-4">
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${p.progress}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  className="h-full bg-brand-primary rounded-full"
                />
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-3 rounded-lg bg-white/5 border border-subtle/20"
              >
                <div className="text-xs text-brand-secondary mb-1">Milestone</div>
                <div className="text-sm font-semibold">{p.milestone}</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-3 rounded-lg bg-white/5 border border-subtle/20"
              >
                <div className="text-xs text-brand-secondary mb-1">Designer</div>
                <div className="text-sm font-semibold">{p.designer}</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-3 rounded-lg bg-white/5 border border-subtle/20"
              >
                <div className="flex items-center gap-2 mb-1">
                  <CalendarDays size={12} className="text-brand-primary" />
                  <span className="text-xs text-brand-secondary">Est. Completion</span>
                </div>
                <div className="text-sm font-semibold">{p.completion}</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-3 rounded-lg bg-white/5 border border-subtle/20"
              >
                <div className="text-xs text-brand-secondary mb-1">Status</div>
                <div className="text-sm font-semibold">{p.status}</div>
              </motion.div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-4 py-2 bg-white/5 border border-brand-primary/30 text-sm font-bold rounded-lg hover:bg-brand-primary/20 transition-colors"
            >
              View Project Details
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}
