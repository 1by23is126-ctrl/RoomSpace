'use client'

import React from 'react'
import { motion } from 'framer-motion'

const reasons = [
  {
    number: '01',
    title: 'Design-Led Process',
    description: 'Every project starts with story, not square footage. We design around how you actually live.',
  },
  {
    number: '02',
    title: 'Vetted Network',
    description: 'Only designers who pass our craft review make it onto NextGen. No exceptions.',
  },
  {
    number: '03',
    title: 'Transparent Pricing',
    description: 'Know your budget before day one. No hidden markups, ever.',
  },
  {
    number: '04',
    title: 'End-to-End Delivery',
    description: 'From first sketch to the last cushion, we stay in the room until it is right.',
  },
]

const offsets = ['ml-0', 'md:ml-12', 'ml-0', 'md:ml-20']

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  return (
    <section className="py-32 px-6 md:px-12 border-t border-subtle" id="why-us">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Left: huge sticky heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="md:col-span-5"
        >
          <div className="md:sticky md:top-32">
            <p className="text-sm uppercase tracking-wider text-brand-secondary font-semibold mb-6">
              The Difference
            </p>
            <h2 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter">
              WHY
              <br />
              CHOOSE
              <br />
              <span className="text-brand-primary">NEXTGEN</span>
            </h2>
          </div>
        </motion.div>

        {/* Right: staggered reasons list, breaking the grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-7 flex flex-col"
        >
          {reasons.map((reason, index) => {
            return (
              <motion.div
                key={reason.number}
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className={`group relative flex items-start gap-6 py-8 border-b border-subtle last:border-b-0 ${offsets[index]}`}
              >
                <span className="text-6xl md:text-7xl font-black text-brand-primary/20 group-hover:text-brand-primary/50 transition-colors leading-none">
                  {reason.number}
                </span>
                <div className="pt-2">
                  <h3 className="text-xl md:text-2xl font-black mb-2">{reason.title}</h3>
                  <p className="text-sm md:text-base text-brand-secondary leading-relaxed max-w-sm">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
