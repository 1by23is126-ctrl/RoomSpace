'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Upload, RotateCcw, Calendar, Download, FileText } from 'lucide-react'

export default function QuickActions() {
  const actions = [
    {
      icon: MessageSquare,
      label: 'Chat with Designer',
      description: 'Message your designer',
    },
    {
      icon: Upload,
      label: 'Upload Inspiration',
      description: 'Add mood boards',
    },
    {
      icon: RotateCcw,
      label: 'Request Revision',
      description: 'Modify design',
    },
    {
      icon: Calendar,
      label: 'Schedule Meeting',
      description: 'Book a time slot',
    },
    {
      icon: Download,
      label: 'Download Invoice',
      description: 'Get payment details',
    },
    {
      icon: FileText,
      label: 'View Documents',
      description: 'All project files',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="p-6 rounded-2xl border border-subtle bg-brand-bg/30"
    >
      <h3 className="text-2xl font-black mb-6">Quick Actions</h3>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 md:grid-cols-3 gap-4"
      >
        {actions.map((action) => {
          const IconComponent = action.icon
          return (
            <motion.button
              key={action.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group p-4 rounded-xl border border-subtle/30 bg-white/5 hover:bg-white/10 transition-all"
            >
              <motion.div
                className="mb-3"
                whileHover={{ scale: 1.15, rotate: 10 }}
              >
                <IconComponent size={24} className="text-brand-primary" />
              </motion.div>
              <div className="text-left">
                <div className="font-bold text-sm group-hover:text-brand-primary transition-colors">
                  {action.label}
                </div>
                <div className="text-xs text-brand-secondary mt-1">{action.description}</div>
              </div>
            </motion.button>
          )
        })}
      </motion.div>
    </motion.section>
  )
}
