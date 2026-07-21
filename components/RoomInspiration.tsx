'use client'

import React from 'react'
import { motion } from 'framer-motion'
import ImagePlaceholder from '@/components/ImagePlaceholder'

const rooms = [
  { name: 'Living Room', span: 'col-span-4 md:col-span-3 row-span-2', rotate: '' },
  { name: 'Bedroom', span: 'col-span-2 md:col-span-3 row-span-1', rotate: '' },
  { name: 'Kitchen', span: 'col-span-3 md:col-span-2 row-span-1', rotate: 'rotate-1' },
  { name: 'Bathroom', span: 'col-span-3 md:col-span-1 row-span-1', rotate: '-rotate-2' },
  { name: 'Home Office', span: 'col-span-3 md:col-span-3 row-span-1', rotate: '' },
  { name: 'Outdoor', span: 'col-span-6 md:col-span-3 row-span-1', rotate: '' },
]

export default function RoomInspiration() {
  return (
    <section className="py-32 px-6 md:px-12 border-t border-subtle relative overflow-hidden" id="inspiration">
      {/* Oversized bleeding word */}
      <div
        className="absolute top-6 left-1/2 -translate-x-1/2 text-[110px] md:text-[220px] font-black text-brand-white/[0.04] whitespace-nowrap pointer-events-none select-none"
        aria-hidden="true"
      >
        INSPIRATION
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <h2 className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-16">
          ROOM
          <br />
          <span className="text-brand-primary">INSPIRATION</span>
        </h2>

        <div className="grid grid-cols-6 auto-rows-[130px] md:auto-rows-[150px] gap-4 grid-flow-row-dense">
          {rooms.map((room, i) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className={`group cursor-pointer ${room.span} ${room.rotate}`}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-subtle group-hover:border-brand-primary/50 transition-colors">
                <ImagePlaceholder className="w-full h-full">
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-lg md:text-2xl font-black">{room.name}</h3>
                  </div>
                </ImagePlaceholder>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
