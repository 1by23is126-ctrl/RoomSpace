'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="py-32 px-6 md:px-12 bg-brand-bg">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        {/* Full Width Bold Section */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-3xl border border-subtle bg-gradient-to-br from-brand-primary/20 via-brand-bg to-brand-bg p-12 md:p-20"
        >
          {/* Background accent */}
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-brand-primary/10 rounded-full blur-3xl" />
          <div className="absolute -left-20 -bottom-20 w-40 h-40 bg-brand-primary/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            {/* Headline */}
            <motion.h2
              variants={itemVariants}
              className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-6"
            >
              Ready to <br />
              <span className="text-brand-primary">Design</span> Your Space?
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-brand-secondary max-w-xl mb-10 leading-relaxed"
            >
              Let's collaborate to create an environment that doesn't just look beautiful, but feels intentional. Every detail matters.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col md:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: '#FF6B4A' }}
                whileTap={{ scale: 0.98 }}
                className="group px-8 py-4 bg-brand-primary text-brand-bg font-black text-lg uppercase tracking-wider rounded-xl flex items-center justify-center md:justify-start gap-3 hover:opacity-90 transition-all"
              >
                Start Your Project
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowRight size={20} />
                </motion.div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, borderColor: '#FF4A2A' }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 border-2 border-brand-white/20 text-brand-white font-black text-lg uppercase tracking-wider rounded-xl hover:border-brand-primary transition-colors"
              >
                View Our Work
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Section - Process */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
        >
          {[
            {
              step: '01',
              title: 'Discovery',
              description: 'We understand your vision, lifestyle, and aesthetic preferences',
            },
            {
              step: '02',
              title: 'Design',
              description: 'Our team creates bold, intentional design that resonates',
            },
            {
              step: '03',
              title: 'Execution',
              description: 'We bring your space to life with meticulous attention to detail',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="p-6 border border-subtle rounded-2xl bg-brand-bg/50 backdrop-blur-sm hover:border-brand-primary/50 transition-colors"
            >
              <p className="text-4xl font-black text-brand-primary mb-4">{item.step}</p>
              <h4 className="text-xl font-black mb-3">{item.title}</h4>
              <p className="text-sm text-brand-secondary leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
