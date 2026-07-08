'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/data/company'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-navy-900/5'
          : 'bg-white/80 backdrop-blur-sm',
      )}
    >
      <nav className="container-content px-6 md:px-10 lg:px-16 h-18 flex items-center justify-between py-4">
        <Link href="/" className="group">
          <span className="font-serif text-xl md:text-2xl text-navy-900 tracking-tight">
            Sydney Oceania
          </span>
          <span className="block text-[10px] tracking-[0.35em] uppercase text-charcoal-muted mt-0.5">
            Yachts
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-charcoal-light hover:text-navy-900 transition-colors tracking-wide"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button href="/booking" size="sm">
            Book a Charter
          </Button>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 text-navy-900"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-white z-40">
          <ul className="px-6 py-8 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 text-charcoal-light hover:text-navy-900 text-base border-b border-sand-200"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <Button href="/booking" className="w-full" onClick={() => setMobileOpen(false)}>
                Book a Charter
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
