import { whyChooseUs } from '@/data/company'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-mist-100">
      <div className="container-content">
        <FadeIn>
          <SectionHeading
            label="Why Choose Us"
            title="The Oceania Difference"
            subtitle="Trusted by thousands for premium harbour experiences across Sydney."
          />
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.08}>
              <div className="bg-white p-8 rounded-sm border border-navy-900/5 h-full">
                <h3 className="font-serif text-lg text-charcoal mb-3">{item.title}</h3>
                <p className="text-charcoal-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
