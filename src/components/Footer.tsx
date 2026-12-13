import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Lock, Mail, MessageSquare, ArrowUpRight, ShieldCheck } from 'lucide-react'
import Logo from './Logo'
import { useSiteSettings } from '../lib/siteSettings'
import { SITE_BUILDER_PAGES, useSiteBuilderConfig, type SiteBuilderPageId } from '../lib/siteBuilder'

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease: 'easeOut' as const },
}

const linkClass =
  'group inline-flex items-center gap-2 text-white/65 transition duration-300 hover:translate-x-1 hover:text-white'

function LinkAccent() {
  return (
    <span className="h-px w-0 bg-emerald-verify transition-all duration-300 group-hover:w-3" aria-hidden="true" />
  )
}

export default function Footer() {
  const { settings } = useSiteSettings()
  const { config } = useSiteBuilderConfig()
  const isAccepting = settings.availabilityStatus === 'accepting'
  const whatsappClean = settings.whatsappNumber.replace(/[^\d]/g, '')

  const navigation = [
    ['Home', '/'],
    ['Transformations', '/transformations'],
    ['Advisory & Process', '/services'],
    ['Articles', '/articles'],
    ['About David', '/about'],
    ['Executive Insights', '/insights'],
    ['Submit Executive Dossier & Resume', '/book'],
  ] as const

  const focusLinks = useMemo(() => {
    const seen = new Set<string>()
    const items: Array<{ label: string; to: string }> = []
    const pageIds = Object.keys(SITE_BUILDER_PAGES) as SiteBuilderPageId[]

    for (const pageId of pageIds) {
      const sections = config?.pages?.[pageId]?.sections || {}
      for (const [sectionId, secCfg] of Object.entries(sections)) {
        if (!secCfg || secCfg.visible === false) continue
        const target = String(secCfg.ctaTarget || '').trim()
        if (!target.startsWith('/focus/')) continue
        if (seen.has(target)) continue
        seen.add(target)
        const label =
          (secCfg.label && secCfg.label.trim()) ||
          (secCfg.heading && secCfg.heading.trim()) ||
          sectionId.replace(/^custom-/, '').replace(/-/g, ' ')
        items.push({ label, to: target })
        if (items.length >= 4) break
      }
      if (items.length >= 4) break
    }

    const fallbackTracks: Array<{ label: string; to: string }> = [
      { label: 'Executive Positioning', to: '/services' },
      { label: 'Board & C-Suite Proof', to: '/transformations' },
      { label: 'Leadership Briefings', to: '/insights' },
      { label: 'Confidential Intake', to: '/book' },
    ]

    for (const track of fallbackTracks) {
      if (items.length >= 5) break
      if (!seen.has(track.to)) {
        seen.add(track.to)
        items.push(track)
      }
    }

    return items.slice(0, 5)
  }, [config])

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B0D10] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,rgba(5,150,105,0.10),transparent_32%),radial-gradient(circle_at_12%_85%,rgba(255,255,255,0.035),transparent_28%)]" />
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 520 520"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -bottom-44 -right-32 h-[520px] w-[520px] text-white/[0.05]"
      >
        <circle cx="260" cy="260" r="210" stroke="currentColor" strokeWidth="1" />
        <circle cx="260" cy="260" r="155" stroke="currentColor" strokeWidth="1" strokeDasharray="5 9" />
        <ellipse cx="260" cy="260" rx="92" ry="210" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="260" cy="260" rx="210" ry="92" stroke="currentColor" strokeWidth="1" />
        <line x1="50" y1="260" x2="470" y2="260" stroke="currentColor" strokeWidth="1" />
        <line x1="260" y1="50" x2="260" y2="470" stroke="currentColor" strokeWidth="1" />
      </motion.svg>

      <div className="container-x relative py-16 sm:py-20">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr_1.15fr]">
          <motion.div {...reveal}>
            <motion.div
              initial={{ opacity: 0, x: -18, scale: 0.94, rotateY: 8 }}
              whileInView={{ opacity: 1, x: 0, scale: [1, 1.025, 1], rotateY: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                opacity: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
                x: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 3, repeat: Infinity, ease: 'easeInOut', times: [0, 0.5, 1] },
                rotateY: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
              }}
              style={{ filter: 'drop-shadow(0 0 14px rgba(16,185,129,0.24))' }}
              className="inline-block origin-left"
            >
              <Logo className="h-12 brightness-0 invert" animateInterval />
            </motion.div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Global executive resume architecture and career positioning for Directors, Vice Presidents, and C-Suite leaders.
            </p>

            <div
              className={`mt-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                isAccepting
                  ? 'border-emerald-verify/30 bg-emerald-verify/10 text-emerald-verify shadow-[0_0_22px_rgba(5,150,105,0.18)]'
                  : 'border-amber-400/25 bg-amber-400/10 text-amber-300 shadow-[0_0_22px_rgba(251,191,36,0.14)]'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isAccepting ? 'bg-emerald-verify animate-pulse' : 'bg-amber-400 animate-pulse'}`} />
              <span>{settings.availabilityText}</span>
            </div>
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">Navigation</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navigation.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className={linkClass}>
                    <LinkAccent />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.16 }}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">Focus &amp; Briefings</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {focusLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    <LinkAccent />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.24 }}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">Direct Executive Desk</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-2 text-white/65">
                <LinkAccent />
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35">Operating base</span>
                  <span className="mt-1 block font-medium text-white/80">{settings.operatingBase}</span>
                </div>
              </li>
              {settings.contactEmail && (
                <li>
                  <a href={`mailto:${settings.contactEmail}`} className={linkClass}>
                    <LinkAccent />
                    <Mail size={15} className="text-emerald-verify" />
                    <span>{settings.contactEmail}</span>
                  </a>
                </li>
              )}
              {whatsappClean && (
                <li>
                  <a href={`https://wa.me/${whatsappClean}`} target="_blank" rel="noreferrer" className={linkClass}>
                    <LinkAccent />
                    <MessageSquare size={15} className="text-emerald-verify" />
                    <span>WhatsApp Executive Desk</span>
                  </a>
                </li>
              )}
              {settings.linkedinUrl && (
                <li>
                  <a href={settings.linkedinUrl} target="_blank" rel="noreferrer" className={linkClass}>
                    <LinkAccent />
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight size={14} className="text-emerald-verify" />
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <ShieldCheck size={14} className="text-emerald-verify" />
                <span>Confidential Mandate Review</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                Share your current CV or target executive mandate for a discreet assessment.
              </p>
              <Link
                to="/book"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-verify transition hover:text-white"
              >
                <span>Start Dossier Intake</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 md:mt-10"
        >
          <p>© {new Date().getFullYear()} David Executive Career. All rights reserved. Strict NDA Protected.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="transition hover:text-white">Privacy</Link>
            <Link to="/terms" className="transition hover:text-white">Terms</Link>
            <Link
              to="/admin"
              className="group inline-flex items-center gap-1.5 text-white/35 transition duration-300 hover:text-white"
              title="Executive Admin Portal"
            >
              <LinkAccent />
              <Lock size={12} className="text-emerald-verify" />
              <span>Admin</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
