'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import ImagePlaceholder from '@/components/ImagePlaceholder'

export default function Testimonials() {
  return (
    <section className="py-32 px-6 md:px-12 border-t border-subtle relative overflow-hidden" id="testimonials">
      <div
        className="absolute -top-16 left-2 md:left-8 text-brand-primary/10 text-[220px] md:text-[340px] font-black leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black leading-tight mb-10 max-w-3xl"
        >
          They transformed our 2 BHK into a space that feels effortlessly luxurious. Every detail reflects our lifestyle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          <ImagePlaceholder className="w-14 h-14 rounded-full" icon={User} iconSize={20} />
          <div>
            <p className="font-bold">Ananya Rao</p>
            <p className="text-sm text-brand-secondary">Indiranagar Homeowner</p>
          </div>
        </motion.div>

        {/* Secondary smaller quote, overlapping and rotated */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 4 }}
          whileInView={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          whileHover={{ rotate: 0, y: -4 }}
          className="mt-16 md:-mt-8 md:ml-auto md:mr-4 max-w-sm bg-brand-bg border border-subtle rounded-2xl p-6 relative z-20 shadow-2xl"
        >
          <p className="text-lg font-bold mb-4 leading-snug">
            &ldquo;Professional, reliable, and fair pricing. Best interior team in Bengaluru.&rdquo;
          </p>
          <p className="text-sm text-brand-secondary">— Arjun Reddy, Koramangala Office</p>
        </motion.div>
      </div>
    </section>
  )
}
