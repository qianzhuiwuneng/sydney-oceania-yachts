import { Hero } from '@/components/home/Hero'
import { About } from '@/components/home/About'
import { Experiences } from '@/components/home/Experiences'
import { FleetPreview } from '@/components/home/FleetPreview'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { Pricing } from '@/components/home/Pricing'
import { Gallery } from '@/components/home/Gallery'
import { Testimonials } from '@/components/home/Testimonials'
import { FAQ } from '@/components/home/FAQ'
import { Contact } from '@/components/home/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experiences />
      <FleetPreview />
      <WhyChooseUs />
      <Pricing />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  )
}
