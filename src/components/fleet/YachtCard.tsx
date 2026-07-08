import Image from 'next/image'
import Link from 'next/link'
import { Users, ArrowRight } from 'lucide-react'
import type { Yacht } from '@/data/yachts'
import { FadeIn } from '@/components/ui/FadeIn'

interface YachtCardProps {
  yacht: Yacht
  index?: number
}

export function YachtCard({ yacht, index = 0 }: YachtCardProps) {
  return (
    <FadeIn delay={index * 0.05}>
      <article className="group bg-white overflow-hidden rounded-sm border border-navy-900/5 hover:border-navy-900/10 transition-all duration-300 h-full flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={yacht.image}
            alt={yacht.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {yacht.featured && (
            <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 text-navy-900 text-xs tracking-wider uppercase">
              Featured
            </span>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <h3 className="font-serif text-xl text-charcoal group-hover:text-navy-900 transition-colors">
                {yacht.name}
              </h3>
              <p className="text-charcoal-muted text-sm mt-0.5">{yacht.type}</p>
            </div>
          </div>

          <p className="text-charcoal-muted text-sm leading-relaxed mb-4 flex-1">
            {yacht.shortDescription}
          </p>

          <div className="flex items-center gap-4 text-sm text-charcoal-light mb-4">
            <span className="flex items-center gap-1.5">
              <Users size={14} className="text-gold-600" />
              Up to {yacht.capacity} guests
            </span>
            <span className="text-gold-600 font-medium">{yacht.priceLabel}</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            {yacht.uses.slice(0, 2).map((use) => (
              <span
                key={use}
                className="px-2.5 py-1 text-[11px] tracking-wide uppercase bg-sand-100 text-charcoal-muted"
              >
                {use}
              </span>
            ))}
          </div>

          <Link
            href={`/fleet/${yacht.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-navy-900 hover:text-gold-600 transition-colors group/link"
          >
            View Details
            <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </article>
    </FadeIn>
  )
}
