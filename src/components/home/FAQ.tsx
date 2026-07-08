'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '@/data/faq'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'
import { cn } from '@/lib/utils'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-padding bg-sand-100">
      <div className="container-content max-w-3xl">
        <FadeIn>
          <SectionHeading
            label="FAQ"
            title="Common Questions"
            subtitle="Everything you need to know before booking your harbour charter."
          />
        </FadeIn>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FadeIn key={faq.question} delay={i * 0.05}>
              <div className="bg-white rounded-sm border border-navy-900/5 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-medium text-charcoal text-sm md:text-base">{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      'text-charcoal-muted flex-shrink-0 transition-transform duration-300',
                      openIndex === i && 'rotate-180',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300',
                    openIndex === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-charcoal-muted text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
