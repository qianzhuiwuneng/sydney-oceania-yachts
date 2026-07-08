import Link from 'next/link'
import Image from 'next/image'
import { Users, ArrowRight } from 'lucide-react'
import { getFeaturedYachts } from '@/data/yachts'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'
import { Button } from '@/components/ui/Button'

export function FleetPreview() {
  const featured = getFeaturedYachts().slice(0, 6)

  return (
    <section className="section-padding bg-white">
      <div className="container-content">
        <FadeIn>
          <SectionHeading
            label="Fleet"
            title="Our Curated Collection"
            subtitle="Over 30 yachts and vessels — from intimate day cruisers to grand event super yachts."
          />
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((yacht, i) => (
            <FadeIn key={yacht.slug} delay={i * 0.06}>
              <article className="group">
                <Link href={`/fleet/${yacht.slug}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-5 bg-sand-200">
                    <Image
                      src={yacht.image}
                      alt={yacht.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-serif text-xl text-navy-900 group-hover:text-gold-600 transition-colors">
                      {yacht.name}
                    </h3>
                    <span className="text-sm text-charcoal-muted whitespace-nowrap">{yacht.priceLabel}</span>
                  </div>
                  <p className="text-charcoal-muted text-sm mb-3 line-clamp-2">{yacht.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs text-charcoal-muted">
                      <Users size={14} />
                      Up to {yacht.capacity} guests
                    </span>
                    <span className="flex items-center gap-1 text-sm text-navy-900 font-medium group-hover:gap-2 transition-all">
                      View Details <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="text-center mt-14">
          <Button href="/fleet" variant="secondary" size="lg">
            View All 30+ Yachts
          </Button>
        </FadeIn>
      </div>
    </section>
  )
}
