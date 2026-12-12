import { Link } from 'react-router-dom'
import { Lock, Mail, MessageSquare, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { useSiteSettings } from '../lib/siteSettings'

export default function Footer() {
  const { settings } = useSiteSettings()
  const isAccepting = settings.availabilityStatus === 'accepting'
  const whatsappClean = settings.whatsappNumber.replace(/[^\d]/g, '')

  return (
    <footer className="border-t border-hairline bg-white/95 backdrop-blur-sm">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo className="h-12" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/70">
              Global executive resume architecture and career positioning for Directors, Vice Presidents, and C-Suite leaders.
            </p>

            {/* Live Availability Indicator Controlled via /admin */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-hairline bg-alabaster px-3.5 py-1.5 text-xs font-medium text-ink">
              <span
                className={`h-2 w-2 rounded-full ${
                  isAccepting ? 'bg-emerald-600 animate-pulse' : 'bg-amber-600'
                }`}
              />
              <span>{settings.availabilityText}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              <li><Link to="/" className="hover:text-ink">Home</Link></li>
              <li><Link to="/transformations" className="hover:text-ink">Transformations</Link></li>
              <li><Link to="/services" className="hover:text-ink">Advisory &amp; Process</Link></li>
              <li><Link to="/articles" className="hover:text-ink">Articles</Link></li>
              <li><Link to="/about" className="hover:text-ink">About David</Link></li>
              <li><Link to="/insights" className="hover:text-ink">Executive Insights</Link></li>
              <li><Link to="/book" className="hover:text-ink">Private Consultation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
              Direct Executive Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
              {settings.contactEmail && (
                <li>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="inline-flex items-center gap-2 hover:text-ink"
                  >
                    <Mail size={15} />
                    <span>{settings.contactEmail}</span>
                  </a>
                </li>
              )}
              {whatsappClean && (
                <li>
                  <a
                    href={`https://wa.me/${whatsappClean}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-ink"
                  >
                    <MessageSquare size={15} />
                    <span>WhatsApp Executive Desk</span>
                  </a>
                </li>
              )}
              {settings.linkedinUrl && (
                <li>
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-ink"
                  >
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-charcoal/60">
          <p>© {new Date().getFullYear()} David Executive Career. All rights reserved. Strict NDA Protected.</p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1 text-charcoal/45 transition hover:text-ink"
            title="Executive Admin Portal"
          >
            <Lock size={12} />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
