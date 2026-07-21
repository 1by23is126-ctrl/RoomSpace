'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import ImagePlaceholder from '@/components/ImagePlaceholder'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: (i: number) => ({
      opacity: 1,
      transition: {
        delay: i * 0.15,
        duration: 0.8,
      },
    }),
  }

  return (
    <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 relative overflow-hidden bg-brand-bg">
      {/* Asymmetrical grid background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-brand-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-brand-primary rounded-full blur-3xl" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl"
      >
        {/* Huge Typography - Asymmetrical Layout */}
        <div className="mb-12 relative">
          <div className="text-7xl md:text-9xl font-black leading-none tracking-tighter mb-4">
            {['FIND', 'YOUR', 'SPACE'].map((word, i) => (
              <motion.div
                key={word}
                custom={i}
                variants={titleVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
              >
                <span className="inline-block">{word}</span>
                {i < 2 && <br />}
              </motion.div>
            ))}
          </div>
          <motion.div
            variants={itemVariants}
            className="absolute -right-12 md:-right-32 top-12 text-6xl md:text-8xl font-black text-brand-primary opacity-20 pointer-events-none"
          >
            •
          </motion.div>
        </div>

        {/* Description - positioned asymmetrically */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-brand-secondary font-medium max-w-md leading-relaxed mb-12"
        >
          Discover extraordinary spaces crafted by award-winning designers. We transform visions into reality through bold, intentional design that inspires.
        </motion.p>

        {/* Search Component */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-2 bg-brand-bg border border-subtle rounded-xl p-2 max-w-md hover:border-brand-primary/50 transition-colors"
        >
          <Search size={20} className="text-brand-secondary ml-4" />
          <input
            type="text"
            placeholder="Search by style, room, or mood..."
            className="flex-1 bg-transparent outline-none text-sm px-4 py-2 placeholder-brand-secondary/50"
          />
          <button className="px-4 py-2 bg-brand-primary text-brand-bg font-bold text-sm rounded-lg hover:opacity-90 transition-opacity">
            Explore
          </button>
        </motion.div>

        {/* Project Cards - Emerging from bottom */}
        <div className="mt-20 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 100, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="group cursor-pointer"
            >
              <motion.div
                whileHover={{
                  y: -12,
                  rotate: -2,
                  transition: { duration: 0.3 },
                }}
                className="bg-gradient-to-br from-brand-primary/20 to-brand-primary/5 border border-subtle rounded-2xl overflow-hidden backdrop-blur-sm hover:border-brand-primary/50 transition-colors"
              >
                <ImagePlaceholder className="aspect-video">
                  <div className="absolute bottom-6 right-6 text-4xl font-black text-brand-primary/40">01</div>
                </ImagePlaceholder>
                <div className="p-6">
                  <h3 className="text-xl font-black mb-2">Modern Minimal</h3>
                  <p className="text-sm text-brand-secondary">
                    Clean lines and intentional spaces
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 2 - Larger and offset */}
            <motion.div
              initial={{ opacity: 0, y: 120, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 2 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="group cursor-pointer"
            >
              <motion.div
                whileHover={{
                  y: -16,
                  rotate: 2,
                  transition: { duration: 0.3 },
                }}
                className="bg-gradient-to-br from-brand-white/10 to-brand-white/5 border border-subtle rounded-2xl overflow-hidden backdrop-blur-sm hover:border-brand-primary/50 transition-colors"
              >
                <ImagePlaceholder className="aspect-video">
                  <div className="absolute bottom-6 right-6 text-4xl font-black text-brand-white/20">02</div>
                </ImagePlaceholder>
                <div className="p-6">
                  <h3 className="text-xl font-black mb-2">Luxury Bold</h3>
                  <p className="text-sm text-brand-secondary">
                    Statement pieces & dramatic contrast
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 100, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="group cursor-pointer"
            >
              <motion.div
                whileHover={{
                  y: -12,
                  rotate: -2,
                  transition: { duration: 0.3 },
                }}
                className="bg-gradient-to-br from-brand-primary/15 to-brand-primary/5 border border-subtle rounded-2xl overflow-hidden backdrop-blur-sm hover:border-brand-primary/50 transition-colors"
              >
                <ImagePlaceholder className="aspect-video">
                  <div className="absolute bottom-6 right-6 text-4xl font-black text-brand-primary/30">03</div>
                </ImagePlaceholder>
                <div className="p-6">
                  <h3 className="text-xl font-black mb-2">Warm Eclectic</h3>
                  <p className="text-sm text-brand-secondary">
                    Textures, warmth & personal stories
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
