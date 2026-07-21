'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import MarketplaceHero from '@/components/marketplace/MarketplaceHero'
import FilterBar, { SortOption, budgetRanges } from '@/components/marketplace/FilterBar'
import FirmCard from '@/components/marketplace/FirmCard'
import CompareTray from '@/components/marketplace/CompareTray'
import CompareModal from '@/components/marketplace/CompareModal'
import { firms } from '@/data/firms'

const SAVED_KEY = 'roomspace_saved_firms'
const MAX_COMPARE = 3

const normalizeText = (value: string) => value.trim().toLowerCase()

const getSearchableFirmText = (firm: (typeof firms)[number]) =>
  [
    firm.name,
    firm.tagline,
    firm.location,
    firm.teamSize,
    firm.startingBudget,
    String(firm.rating),
    String(firm.reviews),
    String(firm.completedProjects),
    String(firm.foundedYear),
    firm.verified ? 'verified' : 'unverified',
    ...firm.styles,
    ...firm.propertyTypes,
    ...firm.awards,
  ]
    .join(' ')
    .toLowerCase()

const matchesSearchQuery = (firm: (typeof firms)[number], search: string) => {
  const normalizedQuery = normalizeText(search)
  if (!normalizedQuery) return true

  const searchableText = getSearchableFirmText(firm)
  return normalizedQuery.split(/[\s,]+/).every((term) => term && searchableText.includes(term))
}

const readMarketplaceFiltersFromUrl = (params: URLSearchParams) => ({
  search: params.get('q') ?? '',
  activeStyles: (params.get('styles') ?? '').split(',').filter(Boolean),
  verifiedOnly: params.get('verified') === '1',
  savedOnly: params.get('saved') === '1',
  sortBy: (params.get('sort') as SortOption) || 'rating',
  locationFilter: params.get('loc'),
  budgetFilter: params.get('budget'),
  ratingFilter: Number(params.get('rating')) || 0,
  propertyFilter: params.get('property'),
})

export default function MarketplacePage() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Initialize filter/search/sort state from the URL so that navigating back
  // from a Firm Detail page (or sharing/reloading a URL) restores the exact
  // same view instead of resetting to defaults.
  const [search, setSearch] = useState(() => searchParams.get('q') ?? '')
  const [activeStyles, setActiveStyles] = useState<string[]>(() => {
    const styles = searchParams.get('styles')
    return styles ? styles.split(',').filter(Boolean) : []
  })
  const [verifiedOnly, setVerifiedOnly] = useState(() => searchParams.get('verified') === '1')
  const [savedOnly, setSavedOnly] = useState(() => searchParams.get('saved') === '1')
  const [sortBy, setSortBy] = useState<SortOption>(() => (searchParams.get('sort') as SortOption) || 'rating')
  const [locationFilter, setLocationFilter] = useState<string | null>(() => searchParams.get('loc'))
  const [budgetFilter, setBudgetFilter] = useState<string | null>(() => searchParams.get('budget'))
  const [ratingFilter, setRatingFilter] = useState<number>(() => Number(searchParams.get('rating')) || 0)
  const [propertyFilter, setPropertyFilter] = useState<string | null>(() => searchParams.get('property'))
  const [saved, setSaved] = useState<string[]>([])
  const [compareList, setCompareList] = useState<string[]>([])
  const [isCompareOpen, setIsCompareOpen] = useState(false)

  useEffect(() => {
    const next = readMarketplaceFiltersFromUrl(searchParams)

    setSearch((prev) => (prev === next.search ? prev : next.search))
    setActiveStyles((prev) =>
      prev.length === next.activeStyles.length && prev.every((style, index) => style === next.activeStyles[index])
        ? prev
        : next.activeStyles
    )
    setVerifiedOnly((prev) => (prev === next.verifiedOnly ? prev : next.verifiedOnly))
    setSavedOnly((prev) => (prev === next.savedOnly ? prev : next.savedOnly))
    setSortBy((prev) => (prev === next.sortBy ? prev : next.sortBy))
    setLocationFilter((prev) => (prev === next.locationFilter ? prev : next.locationFilter))
    setBudgetFilter((prev) => (prev === next.budgetFilter ? prev : next.budgetFilter))
    setRatingFilter((prev) => (prev === next.ratingFilter ? prev : next.ratingFilter))
    setPropertyFilter((prev) => (prev === next.propertyFilter ? prev : next.propertyFilter))
  }, [searchParams])

  // Keep the URL in sync with the current filters/search/sort so the browser
  // history entry (and therefore the Back button) reflects this exact state.
  useEffect(() => {
    const params = new URLSearchParams()
    if (search) params.set('q', search)
    if (activeStyles.length) params.set('styles', activeStyles.join(','))
    if (verifiedOnly) params.set('verified', '1')
    if (savedOnly) params.set('saved', '1')
    if (sortBy !== 'rating') params.set('sort', sortBy)
    if (locationFilter) params.set('loc', locationFilter)
    if (budgetFilter) params.set('budget', budgetFilter)
    if (ratingFilter > 0) params.set('rating', String(ratingFilter))
    if (propertyFilter) params.set('property', propertyFilter)

    const queryString = params.toString()
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, activeStyles, verifiedOnly, savedOnly, sortBy, locationFilter, budgetFilter, ratingFilter, propertyFilter])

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
  }, [])

  useEffect(() => {
    window.localStorage.setItem(SAVED_KEY, JSON.stringify(saved))
  }, [saved])

  const allStyles = useMemo(
    () => Array.from(new Set(firms.flatMap((firm) => firm.styles))).sort(),
    []
  )

  const toggleStyle = (style: string) => {
    setActiveStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    )
  }

  const toggleSave = (id: string) => {
    setSaved((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  const toggleCompare = (id: string) => {
    setCompareList((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id)
      if (prev.length >= MAX_COMPARE) return prev
      return [...prev, id]
    })
  }

  const clearAllFilters = () => {
    setSearch('')
    setActiveStyles([])
    setVerifiedOnly(false)
    setSavedOnly(false)
    setLocationFilter(null)
    setBudgetFilter(null)
    setRatingFilter(0)
    setPropertyFilter(null)
    setSortBy('rating')
  }

  const filteredFirms = useMemo(() => {
    const activeBudgetRange = budgetRanges.find((r) => r.key === budgetFilter)

    let result = firms.filter((firm) => {
      const matchesSearch = matchesSearchQuery(firm, search)

      const matchesStyles =
        activeStyles.length === 0 || activeStyles.some((s) => firm.styles.includes(s))

      const matchesVerified = !verifiedOnly || firm.verified
      const matchesSaved = !savedOnly || saved.includes(firm.id)
      const matchesLocation = !locationFilter || firm.location.toLowerCase().includes(locationFilter.toLowerCase())
      const matchesBudget =
        !activeBudgetRange || (firm.budgetFrom >= activeBudgetRange.min && firm.budgetFrom < activeBudgetRange.max)
      const matchesRating = ratingFilter === 0 || firm.rating >= ratingFilter
      const matchesProperty = !propertyFilter || firm.propertyTypes.includes(propertyFilter)

      return (
        matchesSearch &&
        matchesStyles &&
        matchesVerified &&
        matchesSaved &&
        matchesLocation &&
        matchesBudget &&
        matchesRating &&
        matchesProperty
      )
    })

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating
        case 'popular':
          return b.reviews - a.reviews
        case 'projects':
          return b.completedProjects - a.completedProjects
        case 'budgetLow':
          return a.budgetFrom - b.budgetFrom
        case 'budgetHigh':
          return b.budgetFrom - a.budgetFrom
        case 'newest':
          return b.foundedYear - a.foundedYear
        default:
          return 0
      }
    })

    return result
  }, [
    search,
    activeStyles,
    verifiedOnly,
    savedOnly,
    saved,
    sortBy,
    locationFilter,
    budgetFilter,
    ratingFilter,
    propertyFilter,
  ])

  const compareFirms = firms.filter((firm) => compareList.includes(firm.id))

  return (
    <main className="bg-brand-bg min-h-screen">
      <Navigation />
      <MarketplaceHero
        search={search}
        setSearch={setSearch}
        resultsCount={filteredFirms.length}
        totalCount={firms.length}
      />
      <FilterBar
        allStyles={allStyles}
        activeStyles={activeStyles}
        toggleStyle={toggleStyle}
        verifiedOnly={verifiedOnly}
        setVerifiedOnly={setVerifiedOnly}
        savedOnly={savedOnly}
        setSavedOnly={setSavedOnly}
        savedCount={saved.length}
        sortBy={sortBy}
        setSortBy={setSortBy}
        locationFilter={locationFilter}
        setLocationFilter={setLocationFilter}
        budgetFilter={budgetFilter}
        setBudgetFilter={setBudgetFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
        propertyFilter={propertyFilter}
        setPropertyFilter={setPropertyFilter}
        onClearAll={clearAllFilters}
      />

      <section className="px-6 md:px-12 py-16 md:py-20 border-b border-subtle">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black mb-10">Trending Firms</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {filteredFirms.slice(0, 3).map((firm, i) => (
              <FirmCard
                key={firm.id}
                firm={firm}
                index={i}
                isSaved={saved.includes(firm.id)}
                onToggleSave={() => toggleSave(firm.id)}
                isComparing={compareList.includes(firm.id)}
                onToggleCompare={() => toggleCompare(firm.id)}
                compareDisabled={compareList.length >= MAX_COMPARE && !compareList.includes(firm.id)}
                spanClass="md:col-span-1"
                offsetClass=""
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl md:text-4xl font-black">Browse Firms</h2>
            <p className="text-xs text-brand-secondary uppercase tracking-wider font-semibold">
              Showing {filteredFirms.length} of {firms.length} firms
            </p>
          </div>

          {filteredFirms.length === 0 ? (
            <div className="text-center py-20 min-h-[55vh] flex flex-col items-center justify-center">
              <p className="text-3xl md:text-4xl font-black mb-4">No matches.</p>
              <p className="text-brand-secondary mb-8 max-w-md mx-auto">
                Try adjusting your filters or search for something different.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={clearAllFilters}
                  className="px-6 py-3 bg-brand-primary text-brand-bg font-bold text-sm uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity"
                >
                  Clear Filters
                </motion.button>
                {(budgetFilter || ratingFilter > 0) && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setBudgetFilter(null)
                      setRatingFilter(0)
                    }}
                    className="px-6 py-3 border border-subtle text-sm font-bold uppercase tracking-wider rounded-lg hover:border-brand-primary/50 hover:bg-white/5 transition-colors"
                  >
                    Adjust Budget
                  </motion.button>
                )}
                {locationFilter && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setLocationFilter(null)}
                    className="px-6 py-3 border border-subtle text-sm font-bold uppercase tracking-wider rounded-lg hover:border-brand-primary/50 hover:bg-white/5 transition-colors"
                  >
                    Explore Nearby Areas
                  </motion.button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredFirms.map((firm, i) => (
                <FirmCard
                  key={firm.id}
                  firm={firm}
                  index={i}
                  isSaved={saved.includes(firm.id)}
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
        {isCompareOpen && (
          <CompareModal firms={compareFirms} onClose={() => setIsCompareOpen(false)} />
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
