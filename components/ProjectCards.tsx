'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ImagePlaceholder from '@/components/ImagePlaceholder'

const projects = [
  {
    id: 1,
    title: 'Luxury Penthouse - Indiranagar',
    category: 'Residential',
    year: '2024',
    tags: ['Modern', 'Minimalist', 'Premium'],
  },
  {
    id: 2,
    title: '3 BHK Villa - Sarjapur Road',
    category: 'Residential',
    year: '2024',
    tags: ['Contemporary', 'Spacious', 'Family'],
  },
  {
    id: 3,
    title: '2 BHK Apartment - Whitefield',
    category: 'Residential',
    year: '2023',
    tags: ['Modern', 'Efficient', 'Tech-Forward'],
  },
  {
    id: 4,
    title: 'Office Interior - Electronic City',
    category: 'Commercial',
    year: '2023',
    tags: ['Corporate', 'Collaborative', 'Professional'],
  },
]

export default function ProjectCards() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="py-32 px-6 md:px-12 bg-brand-bg" id="projects">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Title */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-6xl md:text-7xl font-black leading-none tracking-tight mb-4">
            Featured <br />
            <span className="text-brand-primary">Projects</span>
          </div>
          <p className="text-brand-secondary text-lg max-w-md">
            Elevating interiors into experiences that resonate
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                {/* Project Card */}
                <div
                  className={`relative overflow-hidden rounded-2xl border border-subtle bg-brand-bg/50 backdrop-blur-sm hover:border-brand-primary/50 transition-colors h-full group`}
                >
                  {/* Image Placeholder */}
                  <ImagePlaceholder className="w-full h-64 md:h-80 group-hover:scale-105 transition-transform duration-500" />

                  {/* Content Overlay */}
                  <div className="p-6 md:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm text-brand-secondary uppercase tracking-wider mb-2 font-semibold">
                          {project.category}
                        </p>
                        <h3 className="text-2xl md:text-3xl font-black leading-tight">
                          {project.title}
                        </h3>
                      </div>
                      <motion.div
                        whileHover={{ rotate: 45, scale: 1.1 }}
                        className="p-2 bg-brand-primary/10 rounded-lg group-hover:bg-brand-primary group-hover:text-brand-bg transition-colors"
                      >
                        <ArrowUpRight size={20} />
                      </motion.div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Year */}
                    <p className="text-sm text-brand-secondary">{project.year}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
