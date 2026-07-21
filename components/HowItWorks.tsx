'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Tell Us Everything',
    description: 'Share your space, your budget, your taste — even the Pinterest board you\u2019re embarrassed about.',
    offset: 'md:mt-0',
  },
  {
    number: '02',
    title: 'Meet Your Match',
    description: 'We pair you with a designer whose portfolio actually fits your life, not just a algorithm.',
    offset: 'md:mt-20',
  },
  {
    number: '03',
    title: 'Approve The Vision',
    description: 'Review 3D renders, material boards, and pricing before a single nail goes in.',
    offset: 'md:mt-8',
  },
  {
    number: '04',
    title: 'Watch It Happen',
    description: 'Track every delivery, install, and finishing touch from your phone.',
    offset: 'md:mt-32',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-32 px-6 md:px-12 border-t border-subtle bg-brand-bg" id="how-it-works">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <h2 className="text-6xl md:text-8xl font-black leading-none tracking-tighter">
            HOW IT
            <br />
            <span className="text-brand-primary">WORKS</span>
          </h2>
          <p className="text-brand-secondary text-lg max-w-xs">
            Four steps. Zero guesswork. A process built for people who hate processes.
          </p>
        </motion.div>

        {/* Diagonal staircase layout */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-0">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className={`relative flex-1 ${step.offset}`}
              >
                <div className="relative rounded-2xl border border-subtle bg-brand-bg/50 backdrop-blur-sm p-6 md:p-8 hover:border-brand-primary/50 transition-colors">
                  <span className="absolute -top-6 -left-2 text-7xl md:text-8xl font-black text-brand-primary/10 select-none pointer-events-none">
                    {step.number}
                  </span>
                  <div className="relative z-10">
                    <h3 className="text-xl md:text-2xl font-black mb-3">{step.title}</h3>
                    <p className="text-sm text-brand-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>

              {index < steps.length - 1 && (
                <div className="hidden md:flex items-center justify-center px-2 pt-16">
                  <ArrowRight size={20} className="text-brand-secondary/40" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
