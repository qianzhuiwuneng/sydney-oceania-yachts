'use client'

import { useState } from 'react'
import { Check, Send } from 'lucide-react'
import { bookingSteps, eventTypes } from '@/data/company'
import { getYachtOptions } from '@/data/yachts'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface BookingFormProps {
  defaultYacht?: string
}

export function BookingForm({ defaultYacht = '' }: BookingFormProps) {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    yacht: defaultYacht,
    eventType: '',
    date: '',
    time: '',
    guests: '',
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const yachtOptions = getYachtOptions()
  const totalSteps = 5

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const canProceed = () => {
    switch (step) {
      case 1: return !!form.yacht
      case 2: return !!form.eventType
      case 3: return !!form.date && !!form.time
      case 4: return !!form.guests
      case 5: return !!form.name && !!form.email
      default: return false
    }
  }

  const handleSubmit = () => {
    setSubmitted(true)
    setStep(6)
  }

  if (submitted) {
    return (
      <div className="bg-sand-50 border border-navy-900/5 rounded-sm p-12 md:p-16 text-center">
        <div className="w-16 h-16 rounded-full bg-mist-200 flex items-center justify-center mx-auto mb-6">
          <Check size={28} className="text-navy-900" />
        </div>
        <h2 className="font-serif text-3xl text-navy-900 mb-4">Thank You</h2>
        <p className="text-charcoal-muted leading-relaxed max-w-md mx-auto">
          Our charter specialist will contact you shortly with availability and a tailored quote.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
        {bookingSteps.slice(0, 5).map((s) => (
          <div
            key={s.step}
            className={cn(
              'text-center p-3 rounded-sm border transition-colors',
              step >= s.step
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-charcoal-muted border-navy-900/10',
            )}
          >
            <span className="text-xs tracking-wider uppercase block mb-1">Step {s.step}</span>
            <span className="text-[11px] leading-tight hidden sm:block">{s.title}</span>
          </div>
        ))}
      </div>

      <div className="bg-sand-50 border border-navy-900/5 rounded-sm p-8 md:p-10">
        {step === 1 && (
          <StepContent title="Choose your yacht" description="Select a vessel from our curated fleet.">
            <select
              value={form.yacht}
              onChange={(e) => update('yacht', e.target.value)}
              className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm focus:border-navy-900/30 focus:outline-none rounded-sm"
            >
              <option value="">Select a yacht</option>
              {yachtOptions.map((y) => (
                <option key={y.slug} value={y.slug}>{y.name}</option>
              ))}
            </select>
            <p className="text-charcoal-muted text-sm mt-3">
              Not sure? <a href="/fleet" className="text-navy-900 underline underline-offset-2">Browse our full fleet</a>
            </p>
          </StepContent>
        )}

        {step === 2 && (
          <StepContent title="Select event type" description="Tell us about your occasion.">
            <div className="grid sm:grid-cols-2 gap-3">
              {eventTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => update('eventType', type)}
                  className={cn(
                    'p-4 text-sm text-left border rounded-sm transition-colors',
                    form.eventType === type
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-navy-900/10 bg-white hover:border-navy-900/20',
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </StepContent>
        )}

        {step === 3 && (
          <StepContent title="Pick date and time" description="Choose your preferred charter schedule.">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-charcoal-muted block mb-2">Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => update('date', e.target.value)}
                  className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm focus:border-navy-900/30 focus:outline-none rounded-sm"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-charcoal-muted block mb-2">Time</label>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => update('time', e.target.value)}
                  className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm focus:border-navy-900/30 focus:outline-none rounded-sm"
                />
              </div>
            </div>
          </StepContent>
        )}

        {step === 4 && (
          <StepContent title="Add guest number" description="We'll ensure the vessel suits your party size.">
            <input
              type="number"
              min="1"
              max="100"
              value={form.guests}
              onChange={(e) => update('guests', e.target.value)}
              placeholder="Number of guests"
              className="w-full max-w-xs bg-white border border-navy-900/10 px-4 py-3 text-sm focus:border-navy-900/30 focus:outline-none rounded-sm"
            />
          </StepContent>
        )}

        {step === 5 && (
          <StepContent title="Submit enquiry" description="Your details so we can confirm availability and send a quote.">
            <div className="space-y-5 max-w-lg">
              <input
                type="text"
                placeholder="Full name *"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm focus:border-navy-900/30 focus:outline-none rounded-sm"
              />
              <input
                type="email"
                placeholder="Email address *"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm focus:border-navy-900/30 focus:outline-none rounded-sm"
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm focus:border-navy-900/30 focus:outline-none rounded-sm"
              />
              <textarea
                rows={3}
                placeholder="Special requests or questions..."
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                className="w-full bg-white border border-navy-900/10 px-4 py-3 text-sm focus:border-navy-900/30 focus:outline-none rounded-sm resize-none"
              />
            </div>
          </StepContent>
        )}

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-navy-900/5">
          {step > 1 ? (
            <Button variant="ghost" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < totalSteps ? (
            <Button onClick={() => setStep(step + 1)} disabled={!canProceed()}>
              Continue
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={!canProceed()}>
              Request Availability
              <Send size={16} />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

function StepContent({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div>
      <h3 className="font-serif text-2xl text-navy-900 mb-2">{title}</h3>
      <p className="text-charcoal-muted text-sm mb-6">{description}</p>
      {children}
    </div>
  )
}

export function BookingPageContent({ defaultYacht }: { defaultYacht?: string }) {
  return (
    <div className="container-content section-padding pt-32">
      <FadeIn>
        <SectionHeading
          label="Book a Charter"
          title="Plan Your Harbour Experience"
          subtitle="Follow our simple booking path — our team will confirm availability and provide a tailored quotation."
        />
      </FadeIn>
      <FadeIn delay={0.1}>
        <BookingForm defaultYacht={defaultYacht} />
      </FadeIn>
    </div>
  )
}
