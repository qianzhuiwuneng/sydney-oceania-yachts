import Link from 'next/link'
import { company, navLinks } from '@/data/company'

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-content section-padding !py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-2xl">Sydney Oceania</span>
              <span className="block text-[10px] tracking-[0.35em] uppercase text-white/50 mt-1">
                Yachts
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-md">
              Premium yacht charters from Darling Harbour, Sydney. Over 30 curated vessels
              for celebrations, corporate events and unforgettable harbour escapes.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li>{company.location}</li>
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-white transition-colors">
                  {company.email}
                </a>
              </li>
              <li>
                <a href={`tel:${company.phone}`} className="hover:text-white transition-colors">
                  {company.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-white/30 text-xs">
            <Link href="#" className="hover:text-white/60 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white/60 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
