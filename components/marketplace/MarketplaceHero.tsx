'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'

interface MarketplaceHeroProps {
  search: string
  setSearch: (value: string) => void
  resultsCount: number
  totalCount: number
}

export default function MarketplaceHero({
  search,
  setSearch,
  resultsCount,
  totalCount,
}: MarketplaceHeroProps) {
  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.7, ease: 'easeOut' },
    }),
  }

  return (
    <section className="pt-28 md:pt-32 pb-14 md:pb-16 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:items-end">
        {/* Huge cropped typography */}
        <div className="md:col-span-7">
          <div className="text-6xl md:text-9xl font-black leading-[0.9] tracking-tighter mb-6">
            {['FIND', 'YOUR', 'FIRM.'].map((word, i) => (
              <motion.div
                key={word}
                custom={i}
                variants={titleVariants}
                initial="hidden"
                animate="visible"
              >
                <span className={word === 'FIRM.' ? 'text-brand-primary' : ''}>{word}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Supporting copy + stat pills, offset to the right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="md:col-span-5 flex flex-col gap-8"
        >
          <p className="text-base md:text-lg text-brand-secondary leading-relaxed max-w-md">
            Browse a curated marketplace of interior design studios — vetted for craft,
            ranked by real clients, and ready to build.
          </p>

          <div className="flex flex-wrap gap-3">
            {[`${totalCount} Verified Studios`, '4.8★ Avg. Rating', '20+ Cities'].map((pill) => (
              <span
                key={pill}
                className="text-xs font-semibold uppercase tracking-wider border border-subtle rounded-full px-4 py-2 text-brand-secondary"
              >
                {pill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Search bar, breaking the grid, overlapping the section below slightly */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.7 }}
        className="max-w-7xl mx-auto mt-8 md:mt-10 relative z-20"
      >
        <div className="flex items-center gap-3 bg-brand-bg border border-subtle rounded-2xl p-2 md:p-3 max-w-2xl hover:border-brand-primary/50 transition-colors shadow-2xl">
          <Search size={22} className="text-brand-secondary ml-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by studio, style, or city..."
            className="flex-1 bg-transparent outline-none text-base px-2 py-3 placeholder-brand-secondary/50"
          />
          <span className="hidden md:inline-block text-xs text-brand-secondary uppercase tracking-wider px-4">
            {resultsCount} results
          </span>
        </div>
      </motion.div>
    </section>
  )
}
