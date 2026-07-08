import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Users, Ruler, Check, ArrowLeft } from 'lucide-react'
import { yachts, getYachtBySlug } from '@/data/yachts'
import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/ui/FadeIn'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return yachts.map((y) => ({ slug: y.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const yacht = getYachtBySlug(slug)
  if (!yacht) return { title: 'Yacht Not Found' }
  return {
    title: yacht.name,
    description: yacht.description,
  }
}

export default async function YachtDetailPage({ params }: Props) {
  const { slug } = await params
  const yacht = getYachtBySlug(slug)
  if (!yacht) notFound()

  return (
    <div className="pt-20">
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={yacht.image}
          alt={yacht.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-950/30" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-950/70 to-transparent h-32" />
        <div className="absolute bottom-8 left-0 right-0 container-content px-6 md:px-10 lg:px-16">
          <Link
            href="/fleet"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Fleet
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl text-white">{yacht.name}</h1>
          <p className="text-white/70 mt-2">{yacht.type} · {yacht.length}</p>
        </div>
      </div>

      <div className="container-content section-padding !pt-12">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-12">
            <FadeIn>
              <div className="flex flex-wrap gap-6 text-sm text-charcoal-light border-b border-navy-900/5 pb-8">
                <span className="flex items-center gap-2">
                  <Users size={16} className="text-gold-600" />
                  Up to {yacht.capacity} guests
                </span>
                <span className="flex items-center gap-2">
                  <Ruler size={16} className="text-gold-600" />
                  {yacht.length}
                </span>
                <span className="text-gold-600 font-medium text-base">{yacht.priceLabel}</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.05}>
              <div>
                <h2 className="font-serif text-2xl text-navy-900 mb-4">About This Vessel</h2>
                <p className="text-charcoal-light leading-relaxed">{yacht.description}</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div>
                <h2 className="font-serif text-2xl text-navy-900 mb-4">Ideal For</h2>
                <div className="flex flex-wrap gap-2">
                  {yacht.uses.map((use) => (
                    <span
                      key={use}
                      className="px-4 py-2 text-xs tracking-wide uppercase bg-sand-100 text-charcoal-muted"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div>
                <h2 className="font-serif text-2xl text-navy-900 mb-4">Onboard Amenities</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {yacht.amenities.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-charcoal-light">
                      <Check size={14} className="text-gold-600 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div>
                <h2 className="font-serif text-2xl text-navy-900 mb-4">Optional Services</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {yacht.optionalServices.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-charcoal-light">
                      <span className="w-1 h-1 rounded-full bg-navy-900 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.25}>
              <div>
                <h2 className="font-serif text-2xl text-navy-900 mb-6">Gallery</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {yacht.gallery.map((src, i) => (
                    <div key={src} className={`relative aspect-[4/3] overflow-hidden rounded-sm bg-sand-200 ${i === 0 ? 'sm:col-span-2 sm:aspect-[21/9]' : ''}`}>
                      <Image
                        src={src}
                        alt={`${yacht.name} gallery ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes={i === 0 ? '100vw' : '(max-width: 640px) 100vw, 50vw'}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-1">
            <FadeIn delay={0.1}>
              <div className="sticky top-28 bg-sand-50 border border-navy-900/5 rounded-sm p-8">
                <p className="text-charcoal-muted text-sm mb-1">Charter from</p>
                <p className="font-serif text-3xl text-navy-900 mb-1">
                  AUD ${yacht.pricePerHour.toLocaleString('en-AU')}
                </p>
                <p className="text-charcoal-muted text-sm mb-6">per hour · min. 3 hours</p>

                <div className="space-y-3 text-sm text-charcoal-light mb-8 pb-8 border-b border-navy-900/5">
                  <div className="flex justify-between">
                    <span>Capacity</span>
                    <span className="font-medium text-charcoal">{yacht.capacity} guests</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Length</span>
                    <span className="font-medium text-charcoal">{yacht.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type</span>
                    <span className="font-medium text-charcoal">{yacht.type}</span>
                  </div>
                </div>

                <Button href={`/booking?yacht=${yacht.slug}`} className="w-full" size="lg">
                  Enquire Now
                </Button>
                <p className="text-charcoal-muted text-xs text-center mt-4 leading-relaxed">
                  Our team will confirm availability and provide a tailored quote within 24 hours.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  )
}
