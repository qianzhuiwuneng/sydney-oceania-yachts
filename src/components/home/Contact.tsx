'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { company, eventTypes } from '@/data/company'
import { getYachtOptions } from '@/data/yachts'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'
import { Button } from '@/components/ui/Button'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const yachtOptions = getYachtOptions()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-content">
        <FadeIn>
          <SectionHeading
            label="Contact"
            title="Get in Touch"
            subtitle="Ready to plan your harbour experience? Reach out and our charter specialists will respond within 24 hours."
          />
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <FadeIn>
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-2xl text-navy-900 mb-2">{company.name}</h3>
                <p className="text-charcoal-muted">{company.location}</p>
              </div>

              <ul className="space-y-6">
                {[
                  { icon: MapPin, label: 'Location', value: company.address },
                  { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
                  { icon: Phone, label: 'Phone', value: company.phone, href: `tel:${company.phone}` },
                ].map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="w-10 h-10 flex items-center justify-center border border-navy-900/10 text-navy-900">
                      <Icon size={18} />
                    </span>
                    <div>
                      <span className="text-charcoal-muted text-xs uppercase tracking-wider block mb-0.5">
                        {label}
                      </span>
                      {href ? (
                        <a href={href} className="text-charcoal hover:text-navy-900 transition-colors">
                          {value}
                        </a>
                      ) : (
                        <span className="text-charcoal">{value}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="aspect-[16/9] bg-sand-200 rounded-sm flex items-center justify-center border border-navy-900/5">
                <div className="text-center p-6">
                  <MapPin size={24} className="mx-auto text-charcoal-muted mb-2" />
                  <p className="text-sm text-charcoal-muted">Darling Harbour, Sydney</p>
                  <p className="text-xs text-charcoal-muted/60 mt-1">Google Map placeholder</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            {submitted ? (
              <div className="bg-sand-50 border border-navy-900/5 rounded-sm p-12 text-center h-full flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-mist-200 flex items-center justify-center mb-6">
                  <Send size={22} className="text-navy-900" />
                </div>
                <h3 className="font-serif text-2xl text-navy-900 mb-3">Thank You</h3>
                <p className="text-charcoal-muted leading-relaxed max-w-sm">
                  Our charter specialist will contact you shortly with availability and a tailored quote.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-sand-50 border border-navy-900/5 rounded-sm p-8 md:p-10 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Name" id="name" required />
                  <Field label="Email" id="email" type="email" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Phone" id="phone" type="tel" />
                  <div>
                    <label htmlFor="eventType" className="text-charcoal-muted text-xs uppercase tracking-wider block mb-2">
                      Event Type
                    </label>
                    <select
                      id="eventType"
                      className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm text-charcoal focus:border-navy-900/30 focus:outline-none rounded-sm"
                    >
                      <option value="">Select event type</option>
                      {eventTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Preferred Date" id="date" type="date" />
                  <Field label="Preferred Time" id="time" type="time" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Number of Guests" id="guests" type="number" min="1" />
                  <div>
                    <label htmlFor="yacht" className="text-charcoal-muted text-xs uppercase tracking-wider block mb-2">
                      Preferred Yacht
                    </label>
                    <select
                      id="yacht"
                      className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm text-charcoal focus:border-navy-900/30 focus:outline-none rounded-sm"
                    >
                      <option value="">Not sure yet</option>
                      {yachtOptions.map((y) => (
                        <option key={y.slug} value={y.slug}>{y.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="text-charcoal-muted text-xs uppercase tracking-wider block mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:border-navy-900/30 focus:outline-none rounded-sm resize-none"
                    placeholder="Tell us about your event, special requests or questions..."
                  />
                </div>
                <Button type="submit" className="w-full sm:w-auto">
                  Request Availability
                </Button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  type = 'text',
  required,
  min,
}: {
  label: string
  id: string
  type?: string
  required?: boolean
  min?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="text-charcoal-muted text-xs uppercase tracking-wider block mb-2">
        {label}{required && ' *'}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        min={min}
        className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:border-navy-900/30 focus:outline-none rounded-sm"
      />
    </div>
  )
}
