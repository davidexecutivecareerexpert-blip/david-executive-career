import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { useBooking } from '../BookingContext'

const links = [
  { label: 'Transformations', href: '#transformations' },
  { label: 'Process', href: '#process' },
  { label: 'Packages', href: '#packages' },
  { label: 'Client Wins', href: '#wins' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const { openBooking } = useBooking()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-hairline bg-white/70 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.02)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <a href="#top" aria-label="David Executive Career home">
          <Logo className="h-10 sm:h-12" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-charcoal/80 transition hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={() => openBooking()} className="btn-primary hidden !py-2.5 sm:inline-flex">
            Book Executive Audit
          </button>
          <button
            className="rounded-full border border-hairline bg-white p-2.5 md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="border-t border-hairline bg-white/95 backdrop-blur-xl md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenu(false)} className="rounded-lg px-2 py-3 text-sm font-medium text-charcoal">
                {l.label}
              </a>
            ))}
            <button onClick={() => { setMenu(false); openBooking() }} className="btn-primary mt-2">
              Book Executive Audit
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
