import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  ChevronDown,
  Globe2,
  Landmark,
  SearchCheck,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react'
import PageShell from '../components/PageShell'
import { useBooking } from '../BookingContext'
import { handleArticleImageError } from '../lib/articlesStore'
import { AuraCard, AuraReveal, AuraStaggerGroup, AuraStaggerItem } from '../components/AuraReveal'
import ExecutiveDiagnostic from '../components/ExecutiveDiagnostic'
import { Link, useLocation } from 'react-router-dom'
import SeoHead from '../components/SeoHead'

const REGIONS = [
  {
    id: 'global',
    label: 'Global Overview',
    location: 'Global retained search',
    cycle: '14–18 weeks',
    conversion: '22–28%',
    competencies: ['Enterprise transformation', 'P&L ownership', 'Board interface', 'Digital operating model'],
    compensation: 'Base 48% · Annual incentive 22% · Equity/LTI 24% · Sign-on 6%',
    note: 'Global mandates reward leaders who can prove enterprise scope, governance maturity, and a clear international operating proposition.',
  },
  {
    id: 'europe',
    label: 'UK & Europe (London)',
    location: 'London · UK & Europe',
    cycle: '16–20 weeks',
    conversion: '18–24%',
    competencies: ['Regulated governance', 'Cross-border integration', 'Capital discipline', 'Stakeholder stewardship'],
    compensation: 'Base 52% · Annual incentive 24% · Equity/LTI 18% · Sign-on 6%',
    note: 'London mandates place exceptional weight on governance, regulated complexity, and the ability to lead across jurisdictions.',
  },
  {
    id: 'north-america',
    label: 'North America (New York)',
    location: 'New York · North America',
    cycle: '12–16 weeks',
    conversion: '24–32%',
    competencies: ['Scale leadership', 'Commercial velocity', 'Capital markets fluency', 'Enterprise growth'],
    compensation: 'Base 42% · Annual incentive 24% · Equity/LTI 28% · Sign-on 6%',
    note: 'New York searches often prioritize speed, scale, direct commercial accountability, and a defensible record of value creation.',
  },
  {
    id: 'mena',
    label: 'Middle East (Dubai / MENA)',
    location: 'Dubai · MENA',
    cycle: '10–14 weeks',
    conversion: '26–34%',
    competencies: ['Transformation delivery', 'Regional expansion', 'Sovereign stakeholder alignment', 'Execution at pace'],
    compensation: 'Base 45% · Annual incentive 20% · Equity/LTI 20% · Sign-on 15%',
    note: 'MENA mandates reward leaders who can combine transformation discipline with regional market fluency and high-velocity execution.',
  },
  {
    id: 'continental-europe',
    label: 'Continental Europe (Zurich / Geneva)',
    location: 'Zurich · Geneva',
    cycle: '14–19 weeks',
    conversion: '20–27%',
    competencies: ['Private banking governance', 'Pharma and industrial leadership', 'Cross-border capital discipline', 'Multilingual stakeholder alignment'],
    compensation: 'Base 51% · Annual incentive 23% · Equity/LTI 20% · Sign-on 6%',
    note: 'Continental European mandates reward leaders who combine regulated governance, long-horizon capital discipline, and cross-border stakeholder fluency.',
  },
] as const

const PLAYBOOKS = [
  {
    title: 'The 12-Second Retained Search Screening Protocol',
    label: 'Search readiness',
    icon: SearchCheck,
    summary: 'A precise sequence for making mandate fit, scope, and enterprise authority immediately visible.',
    steps: [
      'Lead with the exact mandate problem and the leadership context required to solve it.',
      'Establish enterprise scope: P&L, capital, workforce, geography, and stakeholder complexity.',
      'Name three quantified outcomes that demonstrate decision authority and commercial impact.',
      'Use retained-search taxonomy consistently across the dossier, LinkedIn, and outreach.',
    ],
  },
  {
    title: 'Structuring Board-Level P&L & EBITDA Narratives',
    label: 'Commercial authority',
    icon: BarChart3,
    summary: 'Convert operating activity into a board-readable account of margin, capital, and strategic choices.',
    steps: [
      'State the economic model, portfolio scale, and decision rights before listing activity.',
      'Connect each intervention to EBITDA, cash flow, margin, or capital efficiency.',
      'Explain the trade-offs made when resources or timing were constrained.',
      'Close with governance evidence: board reporting, risk visibility, and accountable outcomes.',
    ],
  },
  {
    title: 'Hidden Executive Market Outreach Strategy',
    label: 'Market access',
    icon: Target,
    summary: 'Reach decision-makers and retained partners before a mandate becomes visible to the wider market.',
    steps: [
      'Define the exact leadership problem you solve and the sectors where that capability is scarce.',
      'Build a focused map of search partners, board influencers, investors, and operating executives.',
      'Send a concise point-of-view message anchored in one relevant outcome and market insight.',
      'Create a disciplined follow-up cadence that adds value instead of repeating a request.',
    ],
  },
  {
    title: 'C-Suite Offer, Equity & Sign-On Leverage',
    label: 'Total reward',
    icon: Landmark,
    summary: 'Protect the full economic value of an executive appointment without weakening the mandate case.',
    steps: [
      'Anchor the discussion in mandate scope, scarcity, and enterprise value creation.',
      'Evaluate base, annual incentive, equity/LTI, and sign-on as distinct economic instruments.',
      'Test vesting, performance conditions, dilution, liquidity, and forfeiture risk.',
      'Negotiate the package as a coherent whole while protecting authority and role clarity.',
    ],
  },
] as const

function InsightsContent() {
  const { openConsultationRouter } = useBooking()
  const { hash } = useLocation()
  const [activeRegion, setActiveRegion] = useState(0)
  const [openPlaybook, setOpenPlaybook] = useState<number | null>(0)
  const region = REGIONS[activeRegion]

  useEffect(() => {
    if (hash !== '#executive-diagnostic') return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('executive-diagnostic')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hash])

  return (
    <div className="pt-24 pb-12 md:pt-28 md:pb-16">
      <section className="container-x">
        <AuraReveal beat={1} variant="glide-left">
          <p className="eyebrow">Executive market intelligence</p>
          <h1 className="mt-4 max-w-5xl text-4xl font-semibold leading-[1.05] sm:text-6xl">
            Search intelligence for leaders who need to move before the market opens.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-charcoal/70">
            Market benchmarks, retained-search tactics, and decision-grade frameworks for senior leaders targeting board, C-suite, and cross-border mandates.
          </p>
        </AuraReveal>

        <AuraReveal beat={2} variant="glide-right" className="mt-8 md:mt-10">
          <AuraCard className="overflow-hidden rounded-3xl bg-obsidian text-white">
            <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
              <div className="relative min-h-[290px] overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85"
                  alt="Global executive financial district"
                  onError={handleArticleImageError}
                  className="absolute inset-0 h-full w-full object-cover grayscale-[30%] sepia-[15%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.19em] text-emerald-verify">Search intelligence briefing</p>
                  <p className="mt-3 font-serif text-2xl leading-snug">Where mandate scarcity meets leadership evidence.</p>
                </div>
              </div>
              <div className="p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-emerald-verify/10 p-3 text-emerald-verify"><Globe2 size={21} /></span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">Global executive search & hiring benchmarks</p>
                    <h2 className="mt-1 text-2xl font-semibold">Choose a market to inspect the benchmark.</h2>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Executive search regions">
                  {REGIONS.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={activeRegion === index}
                      onClick={() => setActiveRegion(index)}
                      className={`relative z-20 pointer-events-auto rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        activeRegion === index
                          ? 'border-emerald-verify bg-emerald-verify text-ink'
                          : 'border-white/15 text-white/65 hover:border-white/45 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <motion.div
                  key={region.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-verify">{region.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{region.note}</p>
                  <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
                    <div className="bg-white/[0.035] p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">Average search cycle</p>
                      <p className="mt-2 font-serif text-2xl font-semibold">{region.cycle}</p>
                    </div>
                    <div className="bg-white/[0.035] p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">Shortlist conversion</p>
                      <p className="mt-2 font-serif text-2xl font-semibold">{region.conversion}</p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">Board competencies in demand</p>
                      <ul className="mt-3 space-y-2">
                        {region.competencies.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-white/70">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-verify" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">Executive compensation mix</p>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">{region.compensation}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </AuraCard>
        </AuraReveal>
      </section>

      <ExecutiveDiagnostic />

      <section className="border-t border-hairline bg-alabaster py-12 md:py-16">
        <div className="container-x">
          <AuraReveal beat={3} variant="glide-left">
            <p className="eyebrow">Executive playbooks</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-5xl">
              Tactical frameworks for the decisions that shape a mandate.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/70">
              Expand each playbook to move from executive positioning to action without losing precision.
            </p>
          </AuraReveal>

          <AuraStaggerGroup className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-2">
            {PLAYBOOKS.map((playbook, index) => {
              const Icon = playbook.icon
              const open = openPlaybook === index
              return (
                <AuraStaggerItem key={playbook.title}>
                  <AuraCard className={`rounded-2xl bg-white ${open ? 'border-emerald-verify/35' : ''}`}>
                    <button
                      type="button"
                      onClick={() => setOpenPlaybook(open ? null : index)}
                      aria-expanded={open}
                      className="relative z-20 pointer-events-auto flex w-full items-start gap-4 p-6 text-left sm:p-7"
                    >
                      <span className="rounded-xl bg-ink p-3 text-emerald-verify"><Icon size={21} /></span>
                      <span className="flex-1">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-verify">{playbook.label}</span>
                        <span className="mt-2 block font-serif text-xl font-semibold leading-snug">{playbook.title}</span>
                        <span className="mt-3 block text-sm leading-relaxed text-charcoal/65">{playbook.summary}</span>
                      </span>
                      <ChevronDown size={18} className={`mt-1 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-hairline px-6 pb-7 pt-5 sm:px-7">
                            <ol className="space-y-4">
                              {playbook.steps.map((step, stepIndex) => (
                                <li key={step} className="flex gap-3 text-sm leading-relaxed text-charcoal/75">
                                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-verify/10 text-[11px] font-bold text-emerald-verify">
                                    {stepIndex + 1}
                                  </span>
                                  {step}
                                </li>
                              ))}
                            </ol>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </AuraCard>
                </AuraStaggerItem>
              )
            })}
          </AuraStaggerGroup>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-x">
          <AuraReveal beat={0} variant="glide-right">
            <AuraCard className="grid overflow-hidden rounded-3xl bg-obsidian text-white lg:grid-cols-[1.1fr_0.9fr]">
              <div className="p-8 sm:p-12">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">
                  <BriefcaseBusiness size={15} /> From intelligence to execution
                </div>
                <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
                  Explore the full executive journal, or turn the strategy into your next mandate.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65">
                  Long-form essays, editorial briefings, and published market analysis live in the Articles journal. For a confidential application of this intelligence to your own career, book a private executive audit.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/articles" className="btn-primary bg-white !text-ink hover:bg-white/90">
                    Read Full Articles <ArrowRight size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openConsultationRouter({
                      source: 'insights',
                      focus: 'Executive market intelligence',
                      context: 'Apply retained-search benchmarks and market positioning frameworks to a target mandate.',
                    })}
                    className="btn-outline border-white/20 !bg-transparent !text-white hover:border-white/50"
                  >
                    <ShieldCheck size={15} /> Book Private Executive Audit
                  </button>
                </div>
              </div>
              <div className="relative min-h-[300px] overflow-hidden border-t border-white/10 lg:border-l lg:border-t-0">
                <img
                  src="https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=1400&q=85"
                  alt="Classic executive advisory architecture"
                  onError={handleArticleImageError}
                  className="absolute inset-0 h-full w-full object-cover grayscale-[30%] sepia-[14%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                  <Users size={16} className="text-emerald-verify" /> Private advisory desk
                </div>
              </div>
            </AuraCard>
          </AuraReveal>
        </div>
      </section>
    </div>
  )
}

export default function InsightsPage() {
  return <PageShell><SeoHead title="Executive Market Intelligence | David Executive Career" description="Global executive search benchmarks and actionable career playbooks." path="/insights" /><InsightsContent /></PageShell>
}
