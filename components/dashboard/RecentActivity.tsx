'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Download, CheckCircle2, FileText } from 'lucide-react'

export default function RecentActivity() {
  const activities = [
    {
      id: 1,
      icon: Download,
      title: 'Designer uploaded new renders',
      description: 'Living room 3D visualizations',
      time: '2 hours ago',
    },
    {
      id: 2,
      icon: CheckCircle2,
      title: 'Material list approved',
      description: 'All flooring & paint selections confirmed',
      time: '5 hours ago',
    },
    {
      id: 3,
      icon: FileText,
      title: 'Site visit completed',
      description: 'Final measurements and assessment done',
      time: '1 day ago',
    },
    {
      id: 4,
      icon: FileText,
      title: 'Invoice generated',
      description: 'Phase 2 payment (₹3.5L) - Due Aug 12',
      time: '2 days ago',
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  }

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 rounded-2xl border border-subtle bg-brand-bg/30"
    >
      <h3 className="text-2xl font-black mb-6">Recent Activity</h3>

      <motion.div className="space-y-4">
        {activities.map((activity) => {
          const IconComponent = activity.icon
          return (
            <motion.div
              key={activity.id}
              variants={itemVariants}
              whileHover={{ x: 4 }}
              className="flex gap-4 p-4 rounded-xl border border-subtle/20 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
            >
              <motion.div
                className="p-3 rounded-lg shrink-0 bg-brand-primary/20"
                whileHover={{ scale: 1.1 }}
              >
                <IconComponent size={18} className="text-brand-primary" />
              </motion.div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm group-hover:text-brand-primary transition-colors">
                  {activity.title}
                </div>
                <div className="text-xs text-brand-secondary mt-1">{activity.description}</div>
              </div>
              <div className="text-xs text-brand-secondary whitespace-nowrap">{activity.time}</div>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.button
        whileHover={{ x: 4 }}
        className="mt-6 text-sm font-semibold text-brand-primary hover:text-brand-primary/80 transition-colors"
      >
        View all updates →
      </motion.button>
    </motion.section>
  )
}
