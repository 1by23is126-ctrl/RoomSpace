'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function DashboardCards() {
  const cards = [
    { title: 'Active Projects', value: 4 },
    { title: 'Budget Used', value: '₹21.4L' },
    { title: 'Remaining Budget', value: '₹7.1L' },
    { title: 'Pending Payments', value: '₹14.2L' },
    { title: 'Upcoming Meetings', value: 2 },
    { title: 'Documents Uploaded', value: 12 },
    { title: 'Tasks Pending', value: 5 },
    { title: 'Days Remaining', value: 35 },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          variants={itemVariants}
          whileHover={{ y: -4 }}
          className="group p-5 rounded-2xl border border-subtle bg-brand-bg/40 hover:bg-brand-bg/60 transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="text-xs font-semibold text-brand-secondary uppercase tracking-wider mb-3">{card.title}</div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 * idx }}
              className="text-2xl md:text-3xl font-black"
            >
              {card.value}
            </motion.div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
