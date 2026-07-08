import Image from 'next/image'
import { company } from '@/data/company'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'

export function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-content">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn>
            <SectionHeading
              align="left"
              label="About Us"
              title="Sydney's Premier Yacht Charter"
              subtitle=""
              className="mb-8"
            />
            <p className="text-charcoal-light leading-relaxed text-base md:text-lg -mt-4">
              {company.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['30+ Vessels', 'Darling Harbour', 'Fully Licensed', 'Local Expert Crew'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-4 py-2 text-xs tracking-wider uppercase border border-navy-900/10 text-charcoal-muted"
                  >
                    {badge}
                  </span>
                ),
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80"
                alt="Sydney Harbour yacht lifestyle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
