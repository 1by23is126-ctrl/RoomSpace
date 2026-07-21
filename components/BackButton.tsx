'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

interface BackButtonProps {
  /** Text shown next to the arrow, e.g. "Back" or "Back to Marketplace" */
  label: string
  /** Where to navigate when there's no browser history to go back to (e.g. direct URL visit) */
  fallbackHref: string
}

/**
 * Sticky back-navigation bar used across secondary/detail pages.
 * Uses router.back() when the user arrived via in-app navigation so the
 * previous page is restored exactly as it was (scroll position, filters,
 * search, sort, etc). Falls back to a normal navigation when there is no
 * history to go back to, e.g. the page was opened directly via URL.
 */
export default function BackButton({ label, fallbackHref }: BackButtonProps) {
  const router = useRouter()
  const [hasHistory, setHasHistory] = useState(false)

  useEffect(() => {
    setHasHistory(window.history.length > 1)
  }, [])

  function handleBack() {
    if (hasHistory) {
      router.back()
    } else {
      router.push(fallbackHref)
    }
  }

  return (
    <div className="sticky top-[68px] z-40 bg-brand-bg/80 backdrop-blur-md border-b border-subtle">
      <div className="px-6 md:px-12 py-4 max-w-7xl mx-auto">
        <motion.button
          onClick={handleBack}
          whileHover={{ x: -4 }}
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-secondary hover:text-brand-primary transition-colors"
        >
          <ArrowLeft size={16} />
          {label}
        </motion.button>
      </div>
    </div>
  )
}
