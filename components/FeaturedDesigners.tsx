'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import ImagePlaceholder from '@/components/ImagePlaceholder'

const designers = [
  { name: 'Amara Reyes', specialty: 'Residential Lead', offset: 'mt-0', rotate: '-rotate-2' },
  { name: 'Jonas Wick', specialty: 'Commercial Lead', offset: 'md:mt-16', rotate: 'rotate-1' },
  { name: 'Priya Nair', specialty: 'Material Direction', offset: 'mt-0', rotate: 'rotate-2' },
  { name: 'Théo Laurent', specialty: 'Spatial Design', offset: 'md:mt-24', rotate: '-rotate-1' },
]

export default function FeaturedDesigners() {
  return (
    <section className="py-32 px-6 md:px-12 border-t border-subtle" id="designers">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <h2 className="md:col-span-1 text-6xl md:text-7xl font-black leading-none tracking-tighter">
            THE
            <br />
            <span className="text-brand-primary">TALENT</span>
          </h2>
          <p className="md:col-span-2 md:pt-3 text-lg text-brand-secondary max-w-lg">
            Every NextGen designer is hand-selected and reviewed for craft, taste, and follow-through. Meet a few of the people behind our best work.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {designers.map((designer, i) => (
            <motion.div
              key={designer.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -12 }}
              className={`group cursor-pointer ${designer.offset}`}
            >
              <div className={`relative aspect-[3/4] rounded-2xl overflow-hidden border border-subtle group-hover:border-brand-primary/50 transition-colors ${designer.rotate}`}>
                <ImagePlaceholder className="w-full h-full" icon={User} iconSize={32}>
                  <div className="absolute top-4 left-4">
                    <p className="text-[10px] uppercase tracking-wider text-brand-white/60 font-semibold">
                      {designer.specialty}
                    </p>
                  </div>
                </ImagePlaceholder>
              </div>
              {/* Name overlapping the bottom edge of the portrait */}
              <div className="relative -mt-5 ml-2 z-10">
                <h3 className="text-2xl md:text-3xl font-black leading-none bg-brand-bg inline-block pr-2">
                  {designer.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
