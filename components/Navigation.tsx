'use client'

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Menu, X, User, Heart } from 'lucide-react'
import Link from 'next/link'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-subtle"
    >
      <div className="px-6 md:px-12 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-black tracking-tight"
          >
            <span className="text-brand-primary">ROOM</span>
            <span>SPACE</span>
          </motion.div>
        </Link>

        {/* Desktop Menu - Clean and Minimal */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/marketplace">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative text-sm font-semibold uppercase tracking-wider text-brand-secondary hover:text-brand-primary transition-colors"
            >
              Marketplace
              {isActive('/marketplace') && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-brand-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 40 }}
                />
              )}
            </motion.div>
          </Link>
        </div>

        {/* Right Side - Search, Favorites, Profile, CTA */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* Wishlist Icon */}
          <Link href="/wishlist">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <Heart size={20} className="text-brand-secondary hover:text-brand-primary" />
            </motion.button>
          </Link>

          {/* Profile Icon */}
          <Link href="/profile">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <User size={20} className="text-brand-secondary hover:text-brand-primary" />
            </motion.button>
          </Link>

          {/* CTA Button */}
          <Link href="/consultation">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:inline-block px-6 py-2.5 bg-brand-primary text-brand-bg font-bold text-xs uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity"
            >
              Book Consultation
            </motion.button>
          </Link>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? (
              <X size={24} className="text-brand-primary" />
            ) : (
              <Menu size={24} />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden border-t border-subtle"
      >
        <div className="px-6 py-6 space-y-4 flex flex-col">
          <Link href="/marketplace" onClick={() => setIsOpen(false)} className="text-lg font-bold hover:text-brand-primary transition-colors">
            Marketplace
          </Link>
          <hr className="border-subtle/30" />
          <Link href="/wishlist" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-lg font-semibold hover:text-brand-primary transition-colors">
            <Heart size={20} />
            Wishlist
          </Link>
          <Link href="/profile" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-lg font-semibold hover:text-brand-primary transition-colors">
            <User size={20} />
            Profile
          </Link>
          <hr className="border-subtle/30" />
          <Link href="/consultation" onClick={() => setIsOpen(false)}>
            <button className="w-full px-6 py-3 bg-brand-primary text-brand-bg font-bold text-sm uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity">
              Book Consultation
            </button>
          </Link>
        </div>
      </motion.div>
    </motion.nav>
  )
}
