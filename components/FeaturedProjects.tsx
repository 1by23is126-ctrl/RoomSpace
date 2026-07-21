'use client'

import React from 'react'
import { motion } from 'framer-motion'
import ImagePlaceholder from '@/components/ImagePlaceholder'

export default function FeaturedProjects() {
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="py-32 px-6 md:px-12 bg-brand-bg border-t border-subtle">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Title - Asymmetrical */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-20"
        >
          <div className="md:col-span-1">
            <h2 className="text-5xl md:text-6xl font-black leading-none tracking-tight mb-4">
              Timeless
              <br />
              <span className="text-brand-primary">Craft</span>
            </h2>
          </div>
          <div className="md:col-span-2 pt-2">
            <p className="text-lg text-brand-secondary leading-relaxed max-w-lg">
              Every project is a masterpiece. From concept to execution, we obsess over every detail. Our approach blends strategic thinking with artistic vision to create spaces that transcend trends.
            </p>
          </div>
        </motion.div>

        {/* Featured Layout - Editorial Style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-max">
          {/* Large Featured Image */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 group cursor-pointer"
          >
            <motion.div
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="relative h-96 md:h-full rounded-2xl overflow-hidden border border-subtle"
            >
              <ImagePlaceholder className="w-full h-full" iconSize={40}>
                <div className="absolute inset-0 p-8 md:p-12 flex items-end">
                  <div>
                    <h3 className="text-3xl md:text-5xl font-black text-brand-white mb-2">
                      Curated <br /> Experiences
                    </h3>
                    <p className="text-brand-white/70 text-sm md:text-base max-w-xs">
                      Design that tells your story
                    </p>
                  </div>
                </div>
              </ImagePlaceholder>
            </motion.div>
          </motion.div>

          {/* Smaller Cards */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="group cursor-pointer"
          >
            <motion.div
              whileHover={{ y: -8 }}
              className="h-48 md:h-auto rounded-2xl overflow-hidden border border-subtle bg-brand-bg/50 backdrop-blur-sm hover:border-brand-primary/50 transition-colors p-6 md:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-sm text-brand-secondary uppercase tracking-wider mb-3 font-semibold">
                  Approach
                </p>
                <h4 className="text-xl font-black mb-4">Research First</h4>
              </div>
              <p className="text-xs text-brand-secondary leading-relaxed">
                We deep dive into your lifestyle, aesthetics, and aspirations before sketching a single line.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="group cursor-pointer"
          >
            <motion.div
              whileHover={{ y: -8 }}
              className="h-48 md:h-auto rounded-2xl overflow-hidden border border-subtle bg-brand-bg/50 backdrop-blur-sm hover:border-brand-primary/50 transition-colors p-6 md:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-sm text-brand-secondary uppercase tracking-wider mb-3 font-semibold">
                  Quality
                </p>
                <h4 className="text-xl font-black mb-4">Uncompromising</h4>
              </div>
              <p className="text-xs text-brand-secondary leading-relaxed">
                Premium materials and expert craftsmanship in every project we undertake.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-20 border-t border-subtle"
        >
          {[
            { number: '150+', label: 'Projects Delivered' },
            { number: '8yr', label: 'Industry Leadership' },
            { number: '48', label: 'Design Awards' },
            { number: '5', label: 'Global Locations' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-black text-brand-primary mb-2">
                {stat.number}
              </p>
              <p className="text-xs md:text-sm text-brand-secondary uppercase tracking-wider font-semibold">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
