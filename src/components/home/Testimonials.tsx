import { testimonials } from '@/data/testimonials'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'

export function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container-content">
        <FadeIn>
          <SectionHeading
            label="Testimonials"
            title="What Our Guests Say"
            subtitle="Real experiences from celebrations, corporate events and harbour escapes."
          />
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <FadeIn key={item.author} delay={i * 0.08}>
              <blockquote className="h-full flex flex-col p-8 bg-sand-50 rounded-sm border border-navy-900/5">
                <p className="text-charcoal-light leading-relaxed flex-1 mb-8 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer>
                  <cite className="not-italic font-medium text-navy-900">{item.author}</cite>
                  <p className="text-charcoal-muted text-sm mt-0.5">{item.occasion}</p>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
