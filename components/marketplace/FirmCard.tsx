'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, Bookmark, Layers, Star, MapPin, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { Firm } from '@/data/firms'
import ImagePlaceholder from '@/components/ImagePlaceholder'

interface FirmCardProps {
  firm: Firm
  index: number
  isSaved: boolean
  onToggleSave: () => void
  isComparing: boolean
  onToggleCompare: () => void
  compareDisabled: boolean
  spanClass: string
  offsetClass: string
}

export default function FirmCard({
  firm,
  index,
  isSaved,
  onToggleSave,
  isComparing,
  onToggleCompare,
  compareDisabled,
  spanClass,
  offsetClass,
}: FirmCardProps) {
  const detailHref = `/firms/${firm.id}`

  const Gallery = (
    <ImagePlaceholder className="h-80 w-full shrink-0 transition-transform duration-500 group-hover:scale-[1.03]">
      {firm.verified && (
        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-brand-bg/80 backdrop-blur-sm border border-brand-primary/30 rounded-full px-3 py-1.5">
          <BadgeCheck size={14} className="text-brand-primary" />
          <span className="text-xs font-bold">Verified</span>
        </div>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation()
          if (compareDisabled) return
          onToggleCompare()
        }}
        disabled={compareDisabled}
        aria-pressed={isComparing}
        aria-label={isComparing ? `Remove ${firm.name} from compare` : `Add ${firm.name} to compare`}
        className={`absolute top-4 right-16 z-20 p-2.5 rounded-full backdrop-blur-sm border transition-colors ${
          isComparing
            ? 'bg-brand-primary/20 border-brand-primary'
            : 'bg-brand-bg/80 border-subtle hover:border-brand-primary/50'
        } ${compareDisabled ? 'opacity-40 cursor-not-allowed' : ''}`}
      >
        <Layers size={16} className={isComparing ? 'text-brand-primary' : 'text-brand-white'} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation()
          onToggleSave()
        }}
        aria-label={isSaved ? `Remove ${firm.name} from saved firms` : `Save ${firm.name}`}
        className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-brand-bg/80 backdrop-blur-sm border border-subtle hover:border-brand-primary/50 transition-colors"
      >
        <Bookmark
          size={16}
          className={isSaved ? 'fill-brand-primary text-brand-primary' : 'text-brand-white'}
        />
      </button>
    </ImagePlaceholder>
  )

  const Info = (
    <div className="flex flex-col justify-between flex-1 p-5 md:p-6">
      <div>
        {/* Firm name + rating - minimal */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-xl md:text-2xl font-black leading-tight">{firm.name}</h3>
          <div className="flex items-center gap-1 shrink-0 bg-brand-primary/10 px-2 py-1 rounded-lg">
            <Star size={14} className="fill-brand-primary text-brand-primary" />
            <span className="text-sm font-bold">{firm.rating}</span>
          </div>
        </div>

        {/* Location only - clean */}
        <p className="text-xs text-brand-secondary mb-3 flex items-center gap-1.5">
          <MapPin size={12} /> {firm.location}
        </p>

        {/* Budget - key info */}
        <div className="mb-4">
          <p className="text-xs text-brand-secondary mb-1">Starting from</p>
          <p className="text-lg font-black text-brand-primary">{firm.startingBudget}</p>
        </div>

        {/* Styles - minimal list */}
        {firm.styles.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {firm.styles.slice(0, 2).map((style) => (
              <span key={style} className="text-xs bg-brand-white/10 text-brand-secondary px-2.5 py-1 rounded-md">
                {style}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-end justify-between pt-4 border-t border-subtle/30 mt-4">
        <div className="text-sm">
          <p className="text-lg font-black">{firm.completedProjects}</p>
          <p className="text-xs text-brand-secondary mt-0.5 whitespace-nowrap">Projects completed</p>
        </div>

        {/* Decorative CTA only. The entire card is the real navigation target via the
            stretched Link below, so this stays non-interactive to avoid nested
            links/buttons and duplicate navigation events. */}
        <span
          aria-hidden="true"
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary transition-all duration-300 group-hover:text-brand-white group-hover:gap-2.5 px-3 py-2 shrink-0 whitespace-nowrap"
        >
          View
          <ArrowUpRight size={14} />
        </span>
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.08 }}
      whileHover={{ y: -10 }}
      className={`relative group ${spanClass} ${offsetClass}`}
    >
      <div className="relative h-full flex flex-col overflow-hidden rounded-3xl border border-subtle bg-brand-bg/40 backdrop-blur-sm transition-colors duration-300 group-hover:border-brand-primary/50 group-hover:shadow-2xl group-hover:shadow-black/40">
        {Gallery}
        <div className="flex-1 flex">{Info}</div>
      </div>

      {/* Stretched link: makes the entire card clickable and keyboard-accessible
          (Tab + Enter + Space) without changing the visual card design. It sits
          above the card content but below the Save button (z-20), so Save still
          works independently. */}
      <Link
        href={detailHref}
        aria-label={`View details for ${firm.name}`}
        prefetch
        onKeyDown={(e) => {
          if (e.key === ' ') {
            e.preventDefault()
            e.currentTarget.click()
          }
        }}
        className="absolute inset-0 z-10 rounded-3xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
      >
        <span className="sr-only">View details for {firm.name}</span>
      </Link>
    </motion.div>
  )
}
