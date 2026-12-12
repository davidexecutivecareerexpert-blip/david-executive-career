import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, ArrowRight, ShieldCheck } from 'lucide-react'
import { useBooking } from '../BookingContext'
import { caseStudies } from '../data/sampleResumes'

const cards = caseStudies.map((c, index) => ({
  template: ['01. CFO Dossier', '02. VP Operations', '03. Chief Product Officer'][index],
  person: c.name,
  name: c.roleLabel,
  score: c.atsAfter,
  lines: c.heroLines,
}))

const cardPose = (index: number, activeIndex: number, isHovered: boolean, compact: boolean) => {
  if (index === activeIndex) {
    return { x: 0, y: isHovered ? -6 : 0, rotateZ: 0, rotateY: 0, scale: isHovered ? 1.02 : 1, zIndex: 30 }
  }
  const offset = (index - activeIndex + 3) % 3
  const side = offset === 1 ? 1 : -1
  return {
    x: isHovered ? side * (compact ? 34 : 36) : side * (compact ? 8 : 14),
    y: isHovered ? -10 : -14,
    rotateZ: isHovered ? side * 9 : side * 2.5,
    rotateY: isHovered ? side * -4 : 0,
    scale: isHovered ? 0.965 : 0.955,
    zIndex: offset === 1 ? 20 : 10,
  }
}

const spring = { type: 'spring' as const, stiffness: 280, damping: 26, mass: 0.9 }

export default function Hero() {
  const { openBooking } = useBooking()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const on = () => setCompact(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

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
            Global Executive Resume &amp; Career Architect
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="mt-6 text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4.25rem]"
          >
            Executive Resumes Engineered to Command{' '}
            <span className="italic text-charcoal/80">Boardroom</span> Offers.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg"
          >
            We transform career histories for Directors, VPs, and C-Suite leaders into high-impact,
            ATS-proof executive narratives that land interviews at top global firms.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.7 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <button type="button" onClick={() => openBooking('Resume Audit')} className="btn-primary">
              Book a 1-on-1 Resume Audit <ArrowRight size={16} />
            </button>
            <a href="#transformations" className="btn-outline">Explore Before &amp; After</a>
          </motion.div>

          <div className="mt-8 flex items-center gap-2 text-xs text-charcoal/70">
            <ShieldCheck size={15} className="text-emerald-verify" />
            Strictly confidential. NDA available on request.
          </div>
        </div>

        <div className="relative z-30 pointer-events-auto">
          {/* 3D interactive deck */}
          <div
            className="perspective relative z-30 mx-auto h-[470px] w-full max-w-[460px] pointer-events-auto sm:h-[540px]"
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
                const pose = cardPose(idx, activeIndex, isHovered, compact)
                return (
                  <motion.div
                    key={c.template}
                    style={{ zIndex: pose.zIndex }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Bring ${c.template} resume template to the front`}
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
                    whileHover={activeIndex === idx ? { y: -8, scale: 1.025 } : { y: -8 }}
                    transition={spring}
                    className="absolute left-1/2 top-[46%] h-[390px] w-[250px] -translate-x-1/2 -translate-y-1/2 sm:h-[430px] sm:w-[320px]"
                  >
                    <div className={`relative z-30 h-full w-full cursor-pointer pointer-events-auto rounded-xl border bg-white p-5 text-left outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 sm:h-[430px] sm:w-[320px] sm:p-6 ${
                      activeIndex === idx
                        ? 'border-emerald-verify/35 shadow-[0_38px_75px_-24px_rgba(10,10,10,0.38)]'
                        : 'border-hairline shadow-[0_26px_55px_-28px_rgba(10,10,10,0.32)]'
                    }`}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="eyebrow">{c.template}</p>
                          <h3 className="mt-2 text-xl font-semibold leading-tight">{c.person}</h3>
                          <p className="mt-0.5 text-xs text-charcoal/65">{c.name}</p>
                        </div>
                        <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-emerald-verify/10 px-2 py-1 text-[10px] font-bold text-emerald-verify">
                          <BadgeCheck size={12} /> {c.score}% ATS Match
                        </span>
                      </div>
                      <div className="mt-5 h-px w-full bg-hairline" />
                      <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Executive Summary</p>
                      <div className="mt-2 space-y-1.5">
                        <div className="h-1.5 w-full rounded bg-ink/10" />
                        <div className="h-1.5 w-11/12 rounded bg-ink/10" />
                        <div className="h-1.5 w-4/5 rounded bg-ink/10" />
                      </div>
                      <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Selected Impact</p>
                      <ul className="mt-3 space-y-3">
                        {c.lines.map((l) => (
                          <li key={l} className="flex gap-2 text-[13px] leading-snug text-charcoal">
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ink" />
                            {l}
                          </li>
                        ))}
                      </ul>
                      <div className="absolute inset-x-6 bottom-6">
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
                )
              })}
            </motion.div>
            <p className="absolute bottom-0 left-0 right-0 text-center text-[11px] uppercase tracking-[0.2em] text-charcoal/50">
              <span className="sm:hidden">Tap a card to bring it forward</span>
              <span className="hidden sm:inline">Hover to fan out · Click any card to inspect</span>
            </p>
          </div>

          <p className="relative z-30 mt-3 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/45 pointer-events-auto">
            Click any card to inspect
          </p>
          <div className="relative z-30 mt-3 flex flex-wrap justify-center gap-2 pointer-events-auto" aria-label="Resume template switcher">
            {cards.map((card, idx) => (
              <button
                key={card.template}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={activeIndex === idx}
                className={`relative z-30 pointer-events-auto overflow-hidden rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  activeIndex === idx ? 'border-ink text-white' : 'border-hairline bg-white text-charcoal hover:border-ink'
                }`}
              >
                {activeIndex === idx && (
                  <motion.span
                    layoutId="activeHeroPill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={spring}
                  />
                )}
                <span className="relative z-10">{card.template}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
