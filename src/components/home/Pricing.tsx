import { pricingTiers } from '@/data/company'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="container-content">
        <FadeIn>
          <SectionHeading
            label="Pricing"
            title="Charter Packages"
            subtitle="Prices vary depending on yacht size, event type, duration, date and additional services. Most private yacht charters start from AUD $650 per hour. Larger event vessels and luxury yachts may range from AUD $1,500 to AUD $3,500+ per hour."
          />
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, i) => (
            <FadeIn key={tier.id} delay={i * 0.08}>
              <div
                className={cn(
                  'flex flex-col h-full p-8 rounded-sm border transition-colors duration-300',
                  tier.featured
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-sand-50 border-navy-900/8 hover:border-navy-900/15',
                )}
              >
                <h3 className={cn('font-serif text-2xl mb-1', tier.featured ? 'text-white' : 'text-navy-900')}>
                  {tier.title}
                </h3>
                <p className={cn('text-sm mb-6', tier.featured ? 'text-white/60' : 'text-charcoal-muted')}>
                  {tier.subtitle}
                </p>
                <p className={cn('text-2xl font-medium mb-4', tier.featured ? 'text-gold-400' : 'text-navy-900')}>
                  {tier.price}
                </p>
                <p className={cn('text-sm leading-relaxed mb-6 flex-1', tier.featured ? 'text-white/70' : 'text-charcoal-muted')}>
                  {tier.description}
                </p>
                <ul className={cn('space-y-2 mb-8 text-sm', tier.featured ? 'text-white/60' : 'text-charcoal-muted')}>
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className={cn('w-1 h-1 rounded-full', tier.featured ? 'bg-gold-400' : 'bg-navy-900')} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  href="/booking"
                  variant={tier.featured ? 'secondary' : 'primary'}
                  className={cn('w-full', tier.featured && 'bg-white text-navy-900 border-white hover:bg-sand-100')}
                >
                  Enquire for Quote
                </Button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
