'use client'

import { useMemo, useState } from 'react'
import { yachts } from '@/data/yachts'
import { YachtCard } from '@/components/fleet/YachtCard'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'
import { cn } from '@/lib/utils'

const capacityFilters = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Up to 12', min: 0, max: 12 },
  { label: '13–25', min: 13, max: 25 },
  { label: '26–40', min: 26, max: 40 },
  { label: '40+', min: 41, max: Infinity },
]

export default function FleetPage() {
  const [activeFilter, setActiveFilter] = useState(0)

  const filtered = useMemo(() => {
    const { min, max } = capacityFilters[activeFilter]
    return yachts.filter((y) => y.capacity >= min && y.capacity <= max)
  }, [activeFilter])

  return (
    <div className="container-content section-padding pt-32">
      <FadeIn>
        <SectionHeading
          label="Fleet"
          title="Our Complete Collection"
          subtitle={`Browse all ${yachts.length} yachts and vessels in our curated Sydney Harbour fleet. Filter by guest capacity to find your perfect match.`}
        />
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="flex flex-wrap gap-2 mb-12">
          {capacityFilters.map((filter, i) => (
            <button
              key={filter.label}
              type="button"
              onClick={() => setActiveFilter(i)}
              className={cn(
                'px-5 py-2.5 text-sm tracking-wide border rounded-sm transition-colors',
                activeFilter === i
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-charcoal-muted border-navy-900/10 hover:border-navy-900/20',
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((yacht, i) => (
          <YachtCard key={yacht.slug} yacht={yacht} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-charcoal-muted py-16">
          No vessels match this filter. Try a different capacity range.
        </p>
      )}
    </div>
  )
}
