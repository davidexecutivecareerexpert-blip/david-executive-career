import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import IndustriesGrid from '../components/IndustriesGrid'
import GlobalFootprint from '../components/GlobalFootprint'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import { useBooking } from '../BookingContext'
import { handleArticleImageError } from '../lib/articlesStore'
import { AuraCard, AuraReveal, AuraStaggerGroup, AuraStaggerItem } from '../components/AuraReveal'
import SeoHead from '../components/SeoHead'
import { useSiteSettings } from '../lib/siteSettings'

const PILLARS = [
  {
    number: '01',
    title: 'Strategic Career Positioning',
    description:
      'Translating your career history, leadership scope, and measurable results into a sharp, recruiter-ready narrative that stands out in competitive executive searches.',
    outcome: 'A clear executive proposition, stronger search relevance, and a narrative built around your most credible evidence.',
    Icon: Target,
  },
  {
    number: '02',
    title: 'Executive Opportunity Access',
    description:
      'Identifying and matching qualified professionals with high-value leadership roles, retained search channels, and global career pathways.',
    outcome: 'A focused opportunity strategy that reaches decision-makers and the right leadership mandates.',
    Icon: Globe2,
  },
  {
    number: '03',
    title: 'Personalized Career Advisory',
    description:
      'Providing discreet, one-on-one strategic guidance for career transitions, executive interviews, and long-term career growth.',
    outcome: 'Confidential, practical guidance that helps you make stronger decisions at every stage of the transition.',
    Icon: ShieldCheck,
  },
] as const

function PortraitFrame() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  return (
    <div
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        setTilt({
          x: ((event.clientY - bounds.top) / bounds.height - 0.5) * -7,
          y: ((event.clientX - bounds.left) / bounds.width - 0.5) * 9,
        })
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative mx-auto max-w-[470px] perspective-[1400px]"
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 130, damping: 18 }}
        className="relative overflow-hidden rounded-2xl border border-hairline bg-obsidian p-3 shadow-[0_35px_90px_-45px_rgba(10,10,10,0.6)]"
      >
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(420px_circle_at_50%_30%,rgba(16,185,129,0.16),transparent_70%)]" />
        <img
          src="/david.jpg"
          alt="David Eniola, Founder and Principal Executive Career Strategist"
          onError={handleArticleImageError}
          className="aspect-[4/5] w-full rounded-xl object-cover object-top"
        />
        <span className="absolute left-3 top-3 h-10 w-10 border-l border-t border-emerald-verify/70" />
        <span className="absolute right-3 top-3 h-10 w-10 border-r border-t border-emerald-verify/70" />
        <span className="absolute bottom-3 left-3 h-10 w-10 border-b border-l border-emerald-verify/70" />
        <span className="absolute bottom-3 right-3 h-10 w-10 border-b border-r border-emerald-verify/70" />
        <div className="absolute inset-x-6 bottom-6 z-20 rounded-xl border border-white/20 bg-ink/75 p-4 backdrop-blur-md">
          <p className="text-xs font-semibold text-white">David Eniola</p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-verify">
            Founder and Principal Executive Career Strategist
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-white/45">Global Remote Advisory</p>
        </div>
      </motion.div>
    </div>
  )
}

function AboutContent() {
  const { openConsultationRouter } = useBooking()
  const { settings } = useSiteSettings()
  const [activePillar, setActivePillar] = useState(0)
  const { scrollYProgress } = useScroll()
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const ringY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const bloomY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <div className="relative overflow-hidden bg-[#DAD4C8]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.07),transparent_22%,rgba(255,255,255,0.18)_62%,rgba(10,10,10,0.08))]" />
        <motion.div
          style={{
            y: gridY,
            backgroundImage:
              'linear-gradient(to right, rgba(10,10,10,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.13) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
          className="absolute inset-0 opacity-[0.32]"
        />
        <motion.div
          style={{ y: bloomY }}
          className="absolute -left-40 top-36 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(5,150,105,0.19),rgba(16,185,129,0.08)_42%,transparent_70%)] blur-3xl"
        />
        <motion.div
          style={{ y: bloomY }}
          className="absolute -right-44 top-[48%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.42),rgba(234,230,220,0.22)_48%,transparent_72%)] blur-3xl"
        />
        <motion.svg
          style={{ y: ringY }}
          animate={{ rotate: 360 }}
          transition={{ duration: 130, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 620 620"
          fill="none"
          className="absolute -right-52 top-24 h-[620px] w-[620px] text-ink/[0.11]"
        >
          <circle cx="310" cy="310" r="245" stroke="currentColor" />
          <circle cx="310" cy="310" r="178" stroke="currentColor" strokeDasharray="5 10" />
          <ellipse cx="310" cy="310" rx="92" ry="245" stroke="currentColor" />
          <ellipse cx="310" cy="310" rx="245" ry="92" stroke="currentColor" />
          <line x1="65" y1="310" x2="555" y2="310" stroke="currentColor" />
          <line x1="310" y1="65" x2="310" y2="555" stroke="currentColor" />
        </motion.svg>
      </div>

      <div className="relative pt-24 pb-12 md:pt-28 md:pb-16">
        <section className="container-x">
          <AuraReveal beat={1} variant="glide-left">
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/65 backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-verify" />
                  About David Executive Career · {settings.operatingBase}
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7 font-serif text-2xl italic text-charcoal/55"
                >
                  David Eniola
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2 max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl"
                >
                  Founder and Principal Executive Career Strategist.
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.32, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7 max-w-2xl font-serif text-2xl leading-snug text-charcoal/70"
                >
                  Where Professional Potential Meets Opportunity.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/70"
                >
                  David Executive Career helps accomplished professionals communicate their commercial value, reach the right leadership opportunities, and move confidently into their next chapter.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.52, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  <button
                    type="button"
                    onClick={() => openConsultationRouter({
                      source: 'about',
                      focus: 'Private executive consultation',
                      context: 'Review career history, leadership scope, target roles, and long-term priorities.',
                    })}
                    className="btn-primary relative z-20 pointer-events-auto"
                  >
                    Schedule a Private Consultation <ArrowRight size={15} />
                  </button>
                  <Link to="/transformations" className="btn-outline relative z-20 pointer-events-auto">
                    Explore Transformations
                  </Link>
                </motion.div>
              </div>
              <PortraitFrame />
            </div>
          </AuraReveal>
        </section>

        <section className="container-x mt-16 md:mt-20">
          <AuraReveal beat={2} variant="glide-right">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <AuraCard className="rounded-3xl bg-white p-8 sm:p-10">
                <p className="eyebrow">Our Story</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                  A direct path from proven capability to career-defining opportunity.
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-charcoal/70">
                  <p>
                    David Executive Career was founded by David Eniola, a career strategist and recruitment specialist with over four years of hands-on experience in executive recruitment, talent sourcing, and career advisory.
                  </p>
                  <p>
                    Built on a clear belief that capable professionals deserve direct access to career-defining roles, David established the practice to connect proven leaders with the organizations actively searching for them.
                  </p>
                  <p>
                    Our work goes far beyond standard resume writing or transactional recruiting. We combine one-on-one career advisory, clear market positioning, and targeted opportunity strategy to help accomplished professionals step into their next leadership chapter.
                  </p>
                </div>
              </AuraCard>

              <AuraCard className="rounded-3xl bg-obsidian p-8 text-white sm:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Our Mission</p>
                <blockquote className="mt-6 font-serif text-2xl leading-snug">
                  To help accomplished professionals clearly communicate their commercial value, build stronger market positioning, and connect with leadership roles matched to their qualifications, track record, and long-term goals.
                </blockquote>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Operating base</p>
                  <p className="mt-2 text-sm font-semibold text-white/80">{settings.operatingBase}</p>
                </div>
              </AuraCard>
            </div>
          </AuraReveal>
        </section>

        <section className="container-x mt-16 md:mt-20">
          <AuraReveal beat={3} variant="glide-left">
            <p className="eyebrow">Our three-pillar approach</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-5xl">
              One advisory practice. Three connected disciplines.
            </h2>
          </AuraReveal>

          <AuraStaggerGroup className="mt-8 grid gap-6 lg:grid-cols-3">
            {PILLARS.map(({ number, title, description, outcome, Icon }, index) => (
              <AuraStaggerItem key={number}>
                <AuraCard
                  role="button"
                  tabIndex={0}
                  aria-pressed={activePillar === index}
                  onClick={() => setActivePillar(index)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setActivePillar(index)
                    }
                  }}
                  className={`group flex min-h-[390px] cursor-pointer flex-col rounded-2xl bg-white p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-8 ${
                    activePillar === index ? 'border-emerald-verify/45 shadow-[0_24px_70px_-38px_rgba(16,185,129,0.35)]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-charcoal/20">{number}</span>
                    <span className="rounded-xl border border-hairline bg-alabaster p-3 text-emerald-verify">
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold">{title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{description}</p>
                  <AnimatePresence mode="wait">
                    {activePillar === index && (
                      <motion.div
                        key={number}
                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                        className="mt-auto border-t border-hairline pt-6"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-verify">Client outcome</p>
                        <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{outcome}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </AuraCard>
              </AuraStaggerItem>
            ))}
          </AuraStaggerGroup>
        </section>

        <GlobalFootprint />

        <section className="container-x mt-16 md:mt-20">
          <AuraReveal beat={0} variant="glide-right">
            <AuraCard className="overflow-hidden rounded-3xl bg-[#0B0D10] text-white">
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="p-8 sm:p-12">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Our Vision & Commitment</p>
                  <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
                    A trusted standard for executive career strategy.
                  </h2>
                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div className="border-t border-white/10 pt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Our Vision</p>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">
                        To stand as a globally trusted career strategy and talent advisory practice, defined by integrity, discretion, tailored execution, and measurable career outcomes.
                      </p>
                    </div>
                    <div className="border-t border-white/10 pt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Our Commitment</p>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">
                        Every leader brings a distinct career background, capability set, and ambition. We treat every engagement with individual focus, strict confidentiality, and attention to opportunities that genuinely matter.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-between border-t border-white/10 p-8 sm:p-10 lg:border-l lg:border-t-0">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Founder sign-off</p>
                    <p className="mt-5 font-serif text-3xl font-semibold">David Eniola</p>
                    <p className="mt-2 text-sm text-white/55">Founder and Principal Executive Career Strategist</p>
                    <p className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-white/70">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-verify" />
                      Every engagement begins with your career, your ambitions, and the leadership opportunities that genuinely fit.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openConsultationRouter({
                      source: 'about',
                      focus: 'Private executive consultation',
                      context: 'Request a confidential review of executive positioning and next-step options.',
                    })}
                    className="btn-primary mt-8 bg-white !text-ink hover:bg-white/90"
                  >
                    Book a Private Consultation <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </AuraCard>
          </AuraReveal>
        </section>

        <section className="container-x mt-10">
          <ConfidentialityBadge />
        </section>

        <AuraReveal beat={1} variant="glide-left"><IndustriesGrid /></AuraReveal>
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <PageShell>
      <SeoHead title="About David Eniola | David Executive Career" description="Meet David Eniola, Founder and Principal Executive Career Strategist." path="/about" />
      <AboutContent />
    </PageShell>
  )
}
