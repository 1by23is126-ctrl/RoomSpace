'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Bookmark,
  ChevronDown,
  SlidersHorizontal,
  MapPin,
  DollarSign,
  Home,
  Star,
  X,
} from 'lucide-react'

export type SortOption = 'rating' | 'popular' | 'newest' | 'budgetLow' | 'budgetHigh' | 'projects'

export interface BudgetRange {
  key: string
  label: string
  min: number
  max: number
}

export const budgetRanges: BudgetRange[] = [
  { key: '5-10', label: '₹5L – ₹10L', min: 500000, max: 1000000 },
  { key: '10-20', label: '₹10L – ₹20L', min: 1000000, max: 2000000 },
  { key: '20-40', label: '₹20L – ₹40L', min: 2000000, max: 4000000 },
  { key: '40plus', label: '₹40L+', min: 4000000, max: Infinity },
]

export const ratingOptions = [
  { key: '4', label: '4+', value: 4 },
  { key: '4.5', label: '4.5+', value: 4.5 },
  { key: '4.8', label: '4.8+', value: 4.8 },
]

export const propertyTypeOptions = ['Apartment', 'Villa', 'Office', 'Commercial', 'Restaurant', 'Retail']

export const locationOptions = [
  'Indiranagar',
  'Koramangala',
  'HSR Layout',
  'Whitefield',
  'Jayanagar',
  'Electronic City',
  'JP Nagar',
  'Rajajinagar',
  'Yelahanka',
  'Hebbal',
]

const sortLabels: Record<SortOption, string> = {
  rating: 'Highest Rated',
  popular: 'Most Popular',
  newest: 'Newest',
  budgetLow: 'Budget: Low to High',
  budgetHigh: 'Budget: High to Low',
  projects: 'Most Projects',
}

interface FilterBarProps {
  allStyles: string[]
  activeStyles: string[]
  toggleStyle: (style: string) => void
  verifiedOnly: boolean
  setVerifiedOnly: (value: boolean) => void
  savedOnly: boolean
  setSavedOnly: (value: boolean) => void
  savedCount: number
  sortBy: SortOption
  setSortBy: (value: SortOption) => void
  locationFilter: string | null
  setLocationFilter: (value: string | null) => void
  budgetFilter: string | null
  setBudgetFilter: (value: string | null) => void
  ratingFilter: number
  setRatingFilter: (value: number) => void
  propertyFilter: string | null
  setPropertyFilter: (value: string | null) => void
  onClearAll: () => void
}

type DropdownKey = 'sort' | 'location' | 'budget' | 'property' | 'rating' | null

export default function FilterBar({
  allStyles,
  activeStyles,
  toggleStyle,
  verifiedOnly,
  setVerifiedOnly,
  savedOnly,
  setSavedOnly,
  savedCount,
  sortBy,
  setSortBy,
  locationFilter,
  setLocationFilter,
  budgetFilter,
  setBudgetFilter,
  ratingFilter,
  setRatingFilter,
  propertyFilter,
  setPropertyFilter,
  onClearAll,
}: FilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Close any open dropdown when clicking outside the filter bar
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key))
  }

  const activeBudget = budgetRanges.find((r) => r.key === budgetFilter)
  const activeRating = ratingOptions.find((r) => r.value === ratingFilter)

  const hasActiveFilters =
    !!locationFilter ||
    !!budgetFilter ||
    ratingFilter > 0 ||
    !!propertyFilter ||
    activeStyles.length > 0 ||
    verifiedOnly ||
    savedOnly

  const chips: { key: string; label: string; onRemove: () => void }[] = []
  if (locationFilter) chips.push({ key: 'location', label: locationFilter, onRemove: () => setLocationFilter(null) })
  if (activeBudget) chips.push({ key: 'budget', label: activeBudget.label, onRemove: () => setBudgetFilter(null) })
  if (activeRating) chips.push({ key: 'rating', label: activeRating.label, onRemove: () => setRatingFilter(0) })
  if (propertyFilter) chips.push({ key: 'property', label: propertyFilter, onRemove: () => setPropertyFilter(null) })
  activeStyles.forEach((style) =>
    chips.push({ key: `style-${style}`, label: style, onRemove: () => toggleStyle(style) })
  )
  if (verifiedOnly) chips.push({ key: 'verified', label: 'Verified', onRemove: () => setVerifiedOnly(false) })
  if (savedOnly) chips.push({ key: 'saved', label: 'Saved', onRemove: () => setSavedOnly(false) })

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-[73px] z-30 bg-brand-bg/95 backdrop-blur-md border-b border-subtle"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 md:py-5">
        {/* Filter pills row */}
        <div className="flex flex-wrap items-center gap-2.5 overflow-visible pb-4 md:pb-0">
          {/* Location Filter */}
          <div className="relative shrink-0">
            <button
              onClick={() => toggleDropdown('location')}
              className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border transition-colors ${
                locationFilter
                  ? 'bg-brand-primary/20 border-brand-primary text-brand-primary'
                  : 'border-subtle hover:border-brand-primary/50 hover:bg-white/5'
              }`}
            >
              <MapPin size={14} />
              {locationFilter ?? 'Location'}
              <ChevronDown size={14} />
            </button>
            {openDropdown === 'location' && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-1 left-0 bg-brand-bg border border-subtle rounded-lg shadow-lg p-2 min-w-[200px] max-h-72 overflow-y-auto z-40"
              >
                <button
                  onClick={() => {
                    setLocationFilter(null)
                    setOpenDropdown(null)
                  }}
                  className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    !locationFilter ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                  }`}
                >
                  All Locations
                </button>
                {locationOptions.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      setLocationFilter(loc)
                      setOpenDropdown(null)
                    }}
                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                      locationFilter === loc ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Budget Filter */}
          <div className="relative shrink-0">
            <button
              onClick={() => toggleDropdown('budget')}
              className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border transition-colors ${
                budgetFilter
                  ? 'bg-brand-primary/20 border-brand-primary text-brand-primary'
                  : 'border-subtle hover:border-brand-primary/50 hover:bg-white/5'
              }`}
            >
              <DollarSign size={14} />
              {activeBudget ? activeBudget.label : 'Budget'}
              <ChevronDown size={14} />
            </button>
            {openDropdown === 'budget' && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-1 left-0 bg-brand-bg border border-subtle rounded-lg shadow-lg p-2 min-w-[180px] z-40"
              >
                <button
                  onClick={() => {
                    setBudgetFilter(null)
                    setOpenDropdown(null)
                  }}
                  className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    !budgetFilter ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                  }`}
                >
                  Any Budget
                </button>
                {budgetRanges.map((range) => (
                  <button
                    key={range.key}
                    onClick={() => {
                      setBudgetFilter(range.key)
                      setOpenDropdown(null)
                    }}
                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                      budgetFilter === range.key ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Property Type Filter */}
          <div className="relative shrink-0">
            <button
              onClick={() => toggleDropdown('property')}
              className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border transition-colors ${
                propertyFilter
                  ? 'bg-brand-primary/20 border-brand-primary text-brand-primary'
                  : 'border-subtle hover:border-brand-primary/50 hover:bg-white/5'
              }`}
            >
              <Home size={14} />
              {propertyFilter ?? 'Property'}
              <ChevronDown size={14} />
            </button>
            {openDropdown === 'property' && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-1 left-0 bg-brand-bg border border-subtle rounded-lg shadow-lg p-2 min-w-[160px] z-40"
              >
                <button
                  onClick={() => {
                    setPropertyFilter(null)
                    setOpenDropdown(null)
                  }}
                  className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    !propertyFilter ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                  }`}
                >
                  All Types
                </button>
                {propertyTypeOptions.map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setPropertyFilter(type)
                      setOpenDropdown(null)
                    }}
                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                      propertyFilter === type ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Rating Filter */}
          <div className="relative shrink-0">
            <button
              onClick={() => toggleDropdown('rating')}
              className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border transition-colors ${
                ratingFilter > 0
                  ? 'bg-brand-primary/20 border-brand-primary text-brand-primary'
                  : 'border-subtle hover:border-brand-primary/50 hover:bg-white/5'
              }`}
            >
              <Star size={14} />
              {activeRating ? activeRating.label : 'Rating'}
              <ChevronDown size={14} />
            </button>
            {openDropdown === 'rating' && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-1 left-0 bg-brand-bg border border-subtle rounded-lg shadow-lg p-2 min-w-[140px] z-40"
              >
                <button
                  onClick={() => {
                    setRatingFilter(0)
                    setOpenDropdown(null)
                  }}
                  className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    ratingFilter === 0 ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                  }`}
                >
                  Any Rating
                </button>
                {ratingOptions.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => {
                      setRatingFilter(opt.value)
                      setOpenDropdown(null)
                    }}
                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                      ratingFilter === opt.value ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Verified Only Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={`shrink-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border transition-colors ${
              verifiedOnly
                ? 'bg-brand-primary/20 border-brand-primary text-brand-primary'
                : 'border-subtle hover:border-brand-primary/50 hover:bg-white/5'
            }`}
          >
            <BadgeCheck size={14} />
            Verified
          </motion.button>

          {/* Saved Firms Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => setSavedOnly(!savedOnly)}
            className={`shrink-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border transition-colors ${
              savedOnly
                ? 'bg-brand-primary/20 border-brand-primary text-brand-primary'
                : 'border-subtle hover:border-brand-primary/50 hover:bg-white/5'
            }`}
          >
            <Bookmark size={14} />
            Saved {savedCount > 0 && `(${savedCount})`}
          </motion.button>

          {/* Clear All Filters */}
          {hasActiveFilters && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={onClearAll}
              className="shrink-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border border-subtle text-brand-secondary hover:border-brand-primary/50 hover:text-brand-primary hover:bg-white/5 transition-colors"
            >
              <X size={14} />
              Clear All
            </motion.button>
          )}

          {/* Sort Dropdown - Right aligned */}
          <div className="md:ml-auto relative shrink-0">
            <button
              onClick={() => toggleDropdown('sort')}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border border-subtle hover:border-brand-primary/50 hover:bg-white/5 transition-colors"
            >
              <SlidersHorizontal size={14} />
              {sortLabels[sortBy]}
              <ChevronDown size={14} />
            </button>
            {openDropdown === 'sort' && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-1 right-0 bg-brand-bg border border-subtle rounded-lg shadow-lg p-2 min-w-[200px] z-40"
              >
                {(Object.entries(sortLabels) as [SortOption, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setSortBy(key)
                      setOpenDropdown(null)
                    }}
                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                      sortBy === key ? 'bg-brand-primary/20 text-brand-primary' : 'hover:bg-white/5'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* Style chips - second row, scrollable */}
        {allStyles.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide mt-4 -mx-6 px-6 md:-mx-12 md:px-12">
            <span className="text-xs text-brand-secondary uppercase tracking-wider font-semibold shrink-0">Styles:</span>
            {allStyles.map((style) => {
              const active = activeStyles.includes(style)
              return (
                <button
                  key={style}
                  onClick={() => toggleStyle(style)}
                  className={`shrink-0 text-xs font-semibold uppercase tracking-wider px-3.5 py-2 rounded-lg border transition-colors ${
                    active
                      ? 'bg-brand-primary text-brand-bg border-brand-primary'
                      : 'border-subtle text-brand-secondary hover:border-brand-primary/50 hover:text-brand-white'
                  }`}
                >
                  {style}
                </button>
              )
            })}
          </div>
        )}

        {/* Active filter chips */}
        {chips.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide mt-4 flex-wrap">
            {chips.map((chip) => (
              <motion.button
                key={chip.key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={chip.onRemove}
                className="shrink-0 flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/30 text-brand-primary hover:bg-brand-primary/20 transition-colors"
              >
                {chip.label}
                <X size={12} />
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
