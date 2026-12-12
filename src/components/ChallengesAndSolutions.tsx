import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BadgeDollarSign, CheckCircle2, ChevronDown, Layers3, Search, ShieldCheck } from 'lucide-react'
import { useBooking } from '../BookingContext'
import { AuraCard, AuraReveal, AuraStaggerGroup, AuraStaggerItem } from './AuraReveal'

const CHALLENGES = [
  {
    number: '01',
    problem: 'Invisible to Retained Search Partners',
    problemDetail:
      'ATS and headhunter taxonomy filters miss senior leaders whose resumes read like daily job descriptions.',
    solution: 'Search-Calibrated Executive Positioning',
    solutionDetail:
      'Restructure the narrative around P&L ownership, EBITDA impact, and board-level search taxonomy.',
    deliverable: 'Search-calibrated executive resume and senior-level keyword architecture.',
    impact: 'Improves retained-search classification and shortlist relevance.',
    Icon: Search,
  },
  {
    number: '02',
    problem: 'Operational Voice Instead of C-Suite Authority',
    problemDetail:
      'Accomplishments list tasks managed rather than enterprise transformation and capital allocation.',
    solution: 'Boardroom Narrative Architecture',
    solutionDetail:
      'Build every career milestone around a commercial thesis, scale metrics, and governance leadership.',
    deliverable: 'Board-ready executive summary and quantified achievement narrative.',
    impact: 'Moves the market from task-level credibility to enterprise authority.',
    Icon: ShieldCheck,
  },
  {
    number: '03',
    problem: 'Fragmented Digital & Executive Footprint',
    problemDetail:
      'Your resume, LinkedIn profile, and executive pitch tell conflicting stories during partner due diligence.',
    solution: '360° Unified Executive Dossier',
    solutionDetail:
      'Synchronize your resume, LinkedIn authority profile, and boardroom pitch letter around one proposition.',
    deliverable: 'Unified resume, LinkedIn, executive bio, and pitch-letter ecosystem.',
    impact: 'Creates immediate due-diligence confidence across every stakeholder channel.',
    Icon: Layers3,
  },
  {
    number: '04',
    problem: 'Under-Positioned Compensation & Equity Leverage',
    problemDetail:
      'Entering final-round interviews without clear market-value framing can cost 15–30% in total package value.',
    solution: 'Executive Offer & Negotiation Playbook',
    solutionDetail:
      'Anchor your compensation thesis around measurable enterprise ROI before numbers are tabled.',
    deliverable: 'Offer evaluation, equity analysis, and executive negotiation playbook.',
    impact: 'Protects total package value while preserving mandate clarity.',
    Icon: BadgeDollarSign,
  },
] as const

export default function ChallengesAndSolutions() {
  const { openBooking } = useBooking()
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const allExpanded = expanded.size === CHALLENGES.length

  const toggle = (number: string) =>
    setExpanded((current) => {
      const next = new Set(current)
      if (next.has(number)) next.delete(number)
      else next.add(number)
      return next
    })

  const toggleAll = () =>
    setExpanded(allExpanded ? new Set() : new Set(CHALLENGES.map(({ number }) => number)))

  return (
    <section className="border-t border-hairline bg-alabaster py-12 md:py-16">
      <div className="container-x">
        <AuraReveal beat={1} variant="glide-left" className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">Executive diagnostic</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Why Qualified Executives Stall, And How We Resolve It
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
            The gap is rarely capability. It is how the market reads your scope, authority, evidence, and economic leverage.
          </p>
        </AuraReveal>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={toggleAll}
            aria-pressed={allExpanded}
            className="relative z-20 pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-xs font-semibold text-ink transition hover:border-emerald-verify hover:text-emerald-verify"
          >
            {allExpanded ? 'Compact View' : 'Expand All Solutions'}
            <ChevronDown size={15} className={`transition-transform ${allExpanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <AuraStaggerGroup className="mt-10 grid items-start gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline lg:grid-cols-2">
          {CHALLENGES.map(({ number, problem, problemDetail, solution, solutionDetail, deliverable, impact, Icon }, index) => {
            const isOpen = expanded.has(number)
            return (
            <AuraStaggerItem key={number}>
              <motion.div
                initial={{ opacity: 0, y: 72, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -8, scale: 1.015 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.9, delay: index * 0.12 }}
                className="relative z-20 pointer-events-auto cursor-pointer"
              >
              <AuraCard className={`flex h-full min-h-[390px] flex-col bg-white p-7 transition-shadow sm:p-9 ${
                isOpen ? 'shadow-[0_24px_70px_-38px_rgba(16,185,129,0.42)]' : 'hover:shadow-[0_24px_70px_-38px_rgba(16,185,129,0.28)]'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-charcoal/20">{number}</span>
                  <span className="rounded-xl border border-hairline bg-alabaster p-3 text-emerald-verify">
                    <Icon size={20} />
                  </span>
                </div>

                <div className="mt-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-red-600/70">Executive bottleneck</p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug">{problem}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{problemDetail}</p>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, scale: 0.96, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', scale: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, scale: 0.96, y: -8 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.9 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-7 rounded-2xl border border-emerald-verify/20 bg-emerald-verify/[0.045] p-5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Strategic solution</p>
                        <h3 className="mt-2 text-xl font-semibold leading-snug">{solution}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{solutionDetail}</p>
                        <div className="mt-5 grid gap-4 border-t border-emerald-verify/15 pt-5 sm:grid-cols-2">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/45">Key deliverable</p>
                            <p className="mt-2 text-xs leading-relaxed text-charcoal/70">{deliverable}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/45">Expected search impact</p>
                            <p className="mt-2 text-xs leading-relaxed text-charcoal/70">{impact}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => toggle(number)}
                  aria-expanded={isOpen}
                  className="relative z-20 pointer-events-auto mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-alabaster px-4 py-2 text-xs font-semibold text-ink transition hover:border-emerald-verify hover:text-emerald-verify"
                >
                  {isOpen ? <CheckCircle2 size={14} /> : <ChevronDown size={14} />}
                  {isOpen ? 'Solution Open' : 'View Strategic Solution'}
                </button>

                <div className="mt-auto pt-8">
                  <span className="block h-px w-12 bg-emerald-verify" />
                </div>
              </AuraCard>
              </motion.div>
            </AuraStaggerItem>
            )
          })}
        </AuraStaggerGroup>

        <AuraReveal beat={2} variant="glide-right" className="mt-10 text-center">
          <button
            type="button"
            onClick={() => openBooking({
              source: 'services',
              focus: 'Executive Career Audit',
              context: 'Assess the current career challenge, target mandate, and executive market positioning.',
            })}
            className="btn-primary relative z-20 pointer-events-auto cursor-pointer"
          >
            Request an Executive Career Audit <ArrowRight size={15} />
          </button>
        </AuraReveal>
      </div>
    </section>
  )
}
