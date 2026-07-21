'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Heart } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import FirmCard from '@/components/marketplace/FirmCard'
import CompareTray from '@/components/marketplace/CompareTray'
import CompareModal from '@/components/marketplace/CompareModal'
import { firms } from '@/data/firms'

const SAVED_KEY = 'roomspace_saved_firms'
const MAX_COMPARE = 3

export default function WishlistPage() {
  const router = useRouter()
  const [saved, setSaved] = useState<string[]>([])
  const [compareList, setCompareList] = useState<string[]>([])
  const [isCompareOpen, setIsCompareOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  const [hasHistory, setHasHistory] = useState(false)

  useEffect(() => {
    setHasHistory(window.history.length > 1)
  }, [])

  function handleBack() {
    if (hasHistory) {
      router.back()
    } else {
      router.push('/marketplace')
    }
  }

  // Load saved firms from localStorage on mount
  useEffect(() => {
    const stored = window.localStorage.getItem(SAVED_KEY)
    if (stored) {
      try {
        setSaved(JSON.parse(stored))
      } catch {
        setSaved([])
      }
    }
    setHydrated(true)
  }, [])

  // Keep localStorage in sync (e.g. after removing a firm from this page)
  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem(SAVED_KEY, JSON.stringify(saved))
  }, [saved, hydrated])

  const toggleSave = (id: string) => {
    setSaved((prev) => prev.filter((s) => s !== id))
    setCompareList((prev) => prev.filter((c) => c !== id))
  }

  const toggleCompare = (id: string) => {
    setCompareList((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id)
      if (prev.length >= MAX_COMPARE) return prev
      return [...prev, id]
    })
  }

  const savedFirms = useMemo(() => firms.filter((firm) => saved.includes(firm.id)), [saved])
  const compareFirms = firms.filter((firm) => compareList.includes(firm.id))

  return (
    <main className="bg-brand-bg min-h-screen text-brand-white">
      <Navigation />

      <section className="px-6 md:px-12 pt-24 pb-8 md:pt-28 md:pb-10 border-b border-subtle">
        <div className="max-w-7xl mx-auto">
          <motion.button
            onClick={handleBack}
            whileHover={{ x: -4 }}
            className="group -ml-3 mb-6 flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold uppercase tracking-wider text-brand-secondary hover:text-brand-primary hover:bg-white/5 transition-colors"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
            Back to Marketplace
          </motion.button>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-3">Wishlist</h1>
              <p className="text-brand-secondary text-base md:text-lg max-w-xl">
                Saved interior design studios you want to compare or book later.
              </p>
              {savedFirms.length > 0 && (
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-secondary/60 mt-3">
                  {savedFirms.length} saved {savedFirms.length === 1 ? 'firm' : 'firms'}
                </p>
              )}
            </div>

            {savedFirms.length > 0 && (
              <Link href="/consultation">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-brand-primary text-brand-bg font-bold text-sm uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Book Consultation
                </motion.button>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 pt-10 pb-16 md:pt-12 md:pb-20">
        <div className="max-w-7xl mx-auto">
          {savedFirms.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex flex-col items-center text-center py-16 md:py-20 px-6 rounded-3xl border border-dashed border-subtle bg-white/[0.03]"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-primary/10 flex items-center justify-center mb-6">
                <Heart size={28} className="text-brand-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-3">Nothing saved yet</h2>
              <p className="text-brand-secondary max-w-md mb-8 leading-relaxed">
                Tap the bookmark icon on any studio to save it here. Build your shortlist and
                compare firms side by side before you decide.
              </p>
              <Link href="/marketplace">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-brand-primary text-brand-bg font-bold text-sm uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity"
                >
                  Explore Marketplace
                </motion.button>
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {savedFirms.map((firm, i) => (
                <FirmCard
                  key={firm.id}
                  firm={firm}
                  index={i}
                  isSaved
                  onToggleSave={() => toggleSave(firm.id)}
                  isComparing={compareList.includes(firm.id)}
                  onToggleCompare={() => toggleCompare(firm.id)}
                  compareDisabled={compareList.length >= MAX_COMPARE && !compareList.includes(firm.id)}
                  spanClass="md:col-span-1"
                  offsetClass=""
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {compareList.length > 0 && !isCompareOpen && (
          <CompareTray
            firms={compareFirms}
            onRemove={toggleCompare}
            onClear={() => setCompareList([])}
            onOpenCompare={() => setIsCompareOpen(true)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCompareOpen && <CompareModal firms={compareFirms} onClose={() => setIsCompareOpen(false)} />}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
