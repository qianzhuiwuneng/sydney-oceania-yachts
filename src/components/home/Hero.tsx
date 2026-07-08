import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { ChevronDown } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1920&q=80"
        alt="Luxury yacht charter on Sydney Harbour"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy-950/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-navy-950/20" />

      <div className="relative z-10 container-content px-6 md:px-10 lg:px-16 text-center pt-24 pb-32">
        <p className="text-gold-400 text-xs tracking-[0.35em] uppercase mb-6 animate-fade-in opacity-0">
          Darling Harbour · Sydney
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white leading-[1.1] tracking-tight mb-6 max-w-4xl mx-auto">
          Luxury Yacht Charters in Sydney Harbour
        </h1>
        <p className="text-white/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Private yacht hire for parties, celebrations, corporate events and
          unforgettable harbour escapes.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/fleet" variant="primary" size="lg" className="min-w-[180px]">
            Explore Yachts
          </Button>
          <Button href="/booking" variant="outline" size="lg" className="min-w-[180px]">
            Plan Your Event
          </Button>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={24} className="animate-bounce" />
      </a>
    </section>
  )
}
