'use client'

import React from 'react'
import { motion } from 'framer-motion'
import ImagePlaceholder from '@/components/ImagePlaceholder'

const items = [
  { index: '01', title: 'Coastal Serenity', tag: 'Living Room', width: 'w-[380px]' },
  { index: '02', title: 'Urban Loft', tag: 'Studio', width: 'w-[280px]' },
  { index: '03', title: 'Desert Modern', tag: 'Bedroom', width: 'w-[280px]' },
  { index: '04', title: 'Nordic Warmth', tag: 'Kitchen', width: 'w-[380px]' },
  { index: '05', title: 'Sunset Terrace', tag: 'Outdoor', width: 'w-[280px]' },
  { index: '06', title: 'Mono Bath', tag: 'Bathroom', width: 'w-[280px]' },
]

export default function TrendingProjects() {
  return (
    <section className="py-32 border-t border-subtle relative overflow-hidden" id="trending">
      {/* Rotated background word */}
      <div
        className="hidden md:flex absolute -left-6 top-0 h-full items-center pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <span
          style={{ writingMode: 'vertical-rl' }}
          className="text-[140px] font-black text-brand-white/[0.03] rotate-180 whitespace-nowrap"
        >
          TRENDING
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-6 md:px-12 mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 relative z-10"
      >
        <h2 className="text-6xl md:text-8xl font-black leading-none tracking-tighter">
          TRENDING <span className="text-brand-primary">NOW</span>
        </h2>
        <p className="text-brand-secondary text-base max-w-xs">
          The styles our clients can't stop requesting this season.
        </p>
      </motion.div>

      <div className="relative z-10">
        <div className="flex gap-6 overflow-x-auto px-6 md:px-12 pb-6 snap-x snap-mandatory scrollbar-hide">
          {items.map((item, i) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative shrink-0 snap-start ${item.width} group cursor-pointer`}
            >
              {/* Index badge overlapping corner */}
              <div className="absolute -top-4 -left-4 w-14 h-14 rounded-full bg-brand-primary text-brand-bg font-black flex items-center justify-center text-lg z-20 border-4 border-brand-bg">
                {item.index}
              </div>

              <div className="rounded-2xl overflow-hidden border border-subtle group-hover:border-brand-primary/50 transition-colors">
                <ImagePlaceholder className="h-72" />
                <div className="p-6">
                  <p className="text-xs uppercase tracking-wider text-brand-secondary font-semibold mb-2">
                    {item.tag}
                  </p>
                  <h3 className="text-xl font-black">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
