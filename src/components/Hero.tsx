import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BadgeCheck, ShieldCheck } from 'lucide-react'
import { caseStudies } from '../data/sampleResumes'
import { SiteBuilderCTA } from './SiteBuilderRuntime'
import type { SiteBuilderSectionConfig } from '../lib/siteBuilder'

const cards = caseStudies.map((c) => ({
  id: c.id,
  person: c.name,
  name: c.roleLabel,
  score: c.atsAfter,
  lines: c.heroLines,
}))

const cardPose = (index: number, activeIndex: number, isHovered: boolean) => {
  const offset = (index - activeIndex + 3) % 3
  if (offset === 0) return { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30, opacity: 1 }
  if (offset === 1) {
    return isHovered
      ? { x: 70, y: 8, rotate: 7, scale: 0.96, zIndex: 20, opacity: 1 }
      : { x: 14, y: 12, rotate: 3, scale: 0.96, zIndex: 20, opacity: 1 }
  }
  return isHovered
    ? { x: -70, y: 14, rotate: -7, scale: 0.92, zIndex: 10, opacity: 1 }
    : { x: -14, y: 22, rotate: -3, scale: 0.92, zIndex: 10, opacity: 1 }
}

const spring = { type: 'spring' as const, stiffness: 320, damping: 32 }

export default function Hero({
  config,
  showResumeDeck = true,
}: {
  config?: SiteBuilderSectionConfig
  showResumeDeck?: boolean
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_30%,rgba(17,24,39,0.06),transparent_70%)]" />
      <div className="container-x grid items-center gap-8 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal"
          >
            <BadgeCheck size={14} className="text-emerald-verify" />
            {config?.eyebrow || 'Global Executive Resume & Career Architect'}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="mt-6 text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4.25rem]"
          >
            {config?.heading || 'Executive Resumes Engineered to Command Boardroom Offers.'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg"
          >
            {config?.body || 'We transform career histories for Directors, VPs, and C-Suite leaders into high-impact, ATS-proof executive narratives that land interviews at top global firms.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.7 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            {config && <SiteBuilderCTA page="home" section={config} className="" />}
            <Link to="/transformations#transformations" className="btn-outline">Explore Before &amp; After</Link>
          </motion.div>

          <div className="mt-8 flex items-center gap-2 text-xs text-charcoal/70">
            <ShieldCheck size={15} className="text-emerald-verify" />
            Strictly confidential. NDA available on request.
          </div>
        </div>

        {showResumeDeck && (
          <div className="relative z-30 pointer-events-auto">
          {/* 3D interactive deck */}
          <div
            className="perspective relative z-30 mx-auto h-[570px] w-full max-w-[400px] sm:h-[600px] sm:max-w-[540px] overflow-visible pointer-events-auto"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setTilt({ x: 0, y: 0 }) }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTilt({
                x: ((e.clientY - r.top) / r.height - 0.5) * -10,
                y: ((e.clientX - r.left) / r.width - 0.5) * 12,
              })
            }}
          >
            <motion.div
              className="preserve-3d absolute inset-0"
              animate={{ rotateX: tilt.x, rotateY: tilt.y }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            >
              {cards.map((c, idx) => {
                const pose = cardPose(idx, activeIndex, isHovered)
                return (
                  <div
                    key={c.id}
                    style={{ zIndex: pose.zIndex }}
                    className="absolute left-1/2 top-[48%] h-[490px] w-[300px] -translate-x-1/2 -translate-y-1/2 sm:h-[520px] sm:w-[390px]"
                  >
                  <motion.div
                    role="button"
                    tabIndex={0}
                    aria-label={`Bring ${c.person} executive dossier to the front`}
                    aria-pressed={activeIndex === idx}
                    onClick={(event) => {
                      event.stopPropagation()
                      setActiveIndex(idx)
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        setActiveIndex(idx)
                      }
                    }}
                    animate={pose}
                    transition={spring}
                    className="h-full w-full"
                  >
                    <div className={`relative z-30 h-full w-full cursor-pointer pointer-events-auto rounded-xl border bg-white px-5 py-5 text-left outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 sm:px-7 sm:py-7 ${
                      activeIndex === idx
                        ? 'border-emerald-verify/35 shadow-[0_38px_75px_-24px_rgba(10,10,10,0.38)]'
                        : 'border-hairline shadow-[0_26px_55px_-28px_rgba(10,10,10,0.32)]'
                    }`}>
                      <div className="flex items-start justify-between gap-3 border-b border-ink/15 pb-4">
                        <div className="min-w-0">
                          <h3 className="font-serif text-[24px] sm:text-[27px] font-semibold leading-tight">{c.person}</h3>
                          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] sm:text-[12px] text-charcoal/65">{c.name}</p>
                          <p className="mt-1 text-[9px] text-charcoal/45 sm:text-[11px]">{caseStudies[idx].location}</p>
                        </div>
                        <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-emerald-verify/20 bg-emerald-verify/[0.06] px-2 py-1 text-[9px] font-bold sm:text-[11px] text-emerald-verify">
                          <BadgeCheck size={12} /> {c.score}% ATS Match
                        </span>
                      </div>
                      <div className="mt-4">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/45 sm:text-[11px]">Executive Profile</p>
                        <p className="mt-2 line-clamp-3 text-[11px] sm:text-[13.5px] leading-relaxed text-charcoal/75">
                          {caseStudies[idx].after.summary}
                        </p>
                      </div>
                      <div className="mt-4 border-y border-hairline py-3">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/45 sm:text-[11px]">Board & P&L Scope</p>
                        <p className="mt-1.5 line-clamp-2 text-[10px] sm:text-[12.5px] leading-relaxed text-charcoal/70">
                          {caseStudies[idx].after.boardSummary}
                        </p>
                      </div>
                      <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/45 sm:text-[11px]">Selected Executive Impact</p>
                      <ul className="mt-2 space-y-2">
                        {c.lines.slice(0, 3).map((line) => (
                          <li key={line} className="flex gap-2 text-[10px] leading-snug sm:text-[12.5px] text-charcoal/80">
                            <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-emerald-verify" />
                            {line}
                          </li>
                        ))}
                      </ul>
                      <div className="absolute inset-x-6 bottom-5">
                        <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
                          <motion.div
                            className="h-full rounded-full bg-emerald-verify"
                            initial={{ width: 0 }}
                            animate={{ width: `${c.score}%` }}
                            transition={{ duration: 1.1, delay: 0.4 }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  </div>
                )
              })}
            </motion.div>
          </div>

        </div>
        )}
      </div>
    </section>
  )
}
