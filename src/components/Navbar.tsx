import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Lock } from 'lucide-react'
import Logo from './Logo'
import { useBooking } from '../BookingContext'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Transformations', to: '/transformations' },
  { label: 'Advisory & Process', to: '/services' },
  { label: 'Articles', to: '/articles' },
  { label: 'About David', to: '/about' },
  { label: 'Insights', to: '/insights' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const { openConsultationRouter } = useBooking()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!menu) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menu])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-hairline bg-white/85 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.02)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link to="/" aria-label="David Executive Career home">
          <Logo className="h-11 sm:h-14" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition ${
                  isActive
                    ? 'text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-ink'
                    : 'text-charcoal/75 hover:text-ink'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white/90 px-3.5 py-2 text-xs font-semibold text-charcoal transition hover:border-ink hover:text-ink"
          >
            <Lock size={12} />
            <span>Admin</span>
          </Link>
          <button
            type="button"
            onClick={() => openConsultationRouter({ source: 'navigation' })}
            className="btn-primary hidden !py-2.5 sm:inline-flex"
          >
            Book Executive Audit
          </button>
          <button
            className="rounded-full border border-hairline bg-white p-2.5 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menu}
            aria-controls="mobile-navigation"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menu && (
        <div id="mobile-navigation" className="border-t border-hairline bg-white/95 backdrop-blur-xl md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setMenu(false)}
                className={({ isActive }) =>
                  `rounded-lg px-2 py-3 text-sm font-medium ${
                    isActive ? 'bg-alabaster text-ink font-semibold' : 'text-charcoal'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/book"
              onClick={() => setMenu(false)}
              className="rounded-lg px-2 py-3 text-sm font-medium text-charcoal"
            >
              Submit Executive Dossier &amp; Resume
            </Link>
            <Link
              to="/admin"
              onClick={() => setMenu(false)}
              className="inline-flex items-center gap-2 rounded-lg px-2 py-3 text-sm font-semibold text-ink"
            >
              <Lock size={14} />
              <span>Admin Command Center</span>
            </Link>
            <button
              onClick={() => {
                setMenu(false)
                openConsultationRouter({ source: 'navigation' })
              }}
              className="btn-primary mt-2"
            >
              Book Executive Audit
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
