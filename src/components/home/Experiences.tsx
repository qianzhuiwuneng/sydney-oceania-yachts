import Image from 'next/image'
import { experiences } from '@/data/experiences'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'

export function Experiences() {
  return (
    <section id="experiences" className="section-padding bg-sand-100">
      <div className="container-content">
        <FadeIn>
          <SectionHeading
            label="Experiences"
            title="Charter for Every Occasion"
            subtitle="From intimate sunset cruises to grand harbour celebrations — find the perfect setting for your event."
          />
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, i) => (
            <FadeIn key={exp.id} delay={i * 0.06}>
              <article className="group bg-white overflow-hidden rounded-sm border border-navy-900/5 hover:border-navy-900/10 transition-colors duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg text-charcoal mb-2">{exp.title}</h3>
                  <p className="text-charcoal-muted text-sm leading-relaxed">{exp.description}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
