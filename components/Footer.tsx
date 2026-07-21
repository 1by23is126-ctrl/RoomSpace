'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <footer className="py-16 px-6 md:px-12 bg-brand-bg border-t border-subtle">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-black mb-4">
              <span className="text-brand-primary">ROOM</span>
              <span>SPACE</span>
            </h3>
            <p className="text-sm text-brand-secondary leading-relaxed">
              Premium interior design for those who demand excellence.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-black uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Projects', 'About', 'Services', 'Journal'].map((link) => (
                <li key={link}>
                  <motion.a
                    whileHover={{ color: '#FF4A2A' }}
                    href="#"
                    className="text-sm text-brand-secondary hover:text-brand-primary transition-colors"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-black uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {['Residential', 'Commercial', 'Consulting', 'Custom Builds'].map((service) => (
                <li key={service}>
                  <motion.a
                    whileHover={{ color: '#FF4A2A' }}
                    href="#"
                    className="text-sm text-brand-secondary hover:text-brand-primary transition-colors"
                  >
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-black uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <p className="text-sm text-brand-secondary mb-3">
              hello@roomspace.design
            </p>
            <p className="text-sm text-brand-secondary mb-4">
              +91 (80) 4005-1234
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Twitter, label: 'Twitter' },
              ].map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  whileHover={{ scale: 1.2, color: '#FF4A2A' }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="p-2 border border-subtle rounded-lg hover:border-brand-primary/50 transition-colors text-brand-secondary hover:text-brand-primary"
                  aria-label={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="border-t border-subtle py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-secondary">
            <p>© 2024 RoomSpace. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-brand-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-brand-primary transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  )
}
