'use client'

import React from 'react'
import { motion } from 'framer-motion'

const quickTransforms = [
  { title: '2 BHK Apartment', location: 'Indiranagar, Bengaluru', offset: 'mt-0' },
  { title: '3 BHK Renovation', location: 'Whitefield, Bengaluru', offset: 'md:mt-10' },
  { title: 'Luxury Penthouse', location: 'HSR Layout, Bengaluru', offset: 'mt-0' },
]

export default function ClientTransformations() {
  return (
    <section className="py-32 px-6 md:px-12 border-t border-subtle overflow-hidden" id="transformations">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-16">
          REAL
          <br />
          <span className="text-brand-primary">TRANSFORMATIONS</span>
        </h2>

        {/* Featured diagonal split before/after */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full h-[420px] md:h-[520px] rounded-3xl overflow-hidden border border-subtle mb-10"
        >
          <div
            className="absolute inset-0 bg-gradient-to-br from-brand-white/10 to-brand-white/5"
            style={{ clipPath: 'polygon(0 0, 65% 0, 35% 100%, 0 100%)' }}
          >
            <span className="absolute top-6 left-6 text-xs md:text-sm uppercase tracking-wider text-brand-secondary font-bold">
              Before
            </span>
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-br from-brand-primary/30 to-brand-primary/10"
            style={{ clipPath: 'polygon(65% 0, 100% 0, 100% 100%, 35% 100%)' }}
          >
            <span className="absolute top-6 right-6 text-xs md:text-sm uppercase tracking-wider text-brand-primary font-bold">
              After
            </span>
          </div>
          <div className="absolute bottom-8 left-8 z-10 max-w-sm">
            <h3 className="text-3xl md:text-5xl font-black mb-2 text-brand-white leading-none">
              Brooklyn Loft Revival
            </h3>
            <p className="text-brand-secondary text-sm md:text-base">
              From dated rental to design-forward home in 6 weeks.
            </p>
          </div>
        </motion.div>

        {/* Smaller staggered transformation strip */}
        <div className="flex flex-col md:flex-row gap-6">
          {quickTransforms.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`flex-1 ${item.offset}`}
            >
              <div className="rounded-2xl border border-subtle overflow-hidden hover:border-brand-primary/50 transition-colors">
                <div className="flex h-32">
                  <div className="w-1/2 bg-gradient-to-br from-brand-white/10 to-brand-white/5" />
                  <div className="w-1/2 bg-gradient-to-br from-brand-primary/25 to-brand-primary/5" />
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-black mb-1">{item.title}</h4>
                  <p className="text-xs text-brand-secondary uppercase tracking-wider">
                    {item.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
