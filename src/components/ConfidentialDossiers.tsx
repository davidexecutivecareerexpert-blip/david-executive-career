import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Clock3, LockKeyhole } from 'lucide-react'
import type { SiteBuilderSectionConfig } from '../lib/siteBuilder'

const HUB_FILTERS = ['All', 'North America', 'UK & Europe', 'Middle East', 'Asia-Pacific'] as const
type HubFilter = (typeof HUB_FILTERS)[number]
type RegionalHub = Exclude<HubFilter, 'All'>

type ExecutiveDossier = {
  id: string
  hubs: RegionalHub[]
  location: string
  sector: string
  priorRole: string
  placedRole: string
  timeline: string
  uplift: string
  quote: string
}

const DOSSIERS: ExecutiveDossier[] = [
  {
    id: 'MANDATE-NA-408',
    hubs: ['North America'],
    location: 'New York',
    sector: 'Enterprise SaaS',
    priorRole: 'VP, North American Sales',
    placedRole: 'Incoming Chief Revenue Officer',
    timeline: '11 weeks',
    uplift: '+28%',
    quote: 'The process clarified the revenue mandate and gave me a stronger basis for evaluating the offer. I entered the role with scope, team remit, and incentives agreed in writing.',
  },
  {
    id: 'MANDATE-UK-216',
    hubs: ['UK & Europe'],
    location: 'London',
    sector: 'Private Equity',
    priorRole: 'Investment Director, Growth Equity',
    placedRole: 'Managing Director & Partner',
    timeline: '13 weeks',
    uplift: '+22%',
    quote: 'The discussions stayed focused on investment judgment and value creation. The role and economics reflected the partnership I was asked to build.',
  },
  {
    id: 'MANDATE-EU-573',
    hubs: ['UK & Europe'],
    location: 'Zurich / Frankfurt',
    sector: 'Global Manufacturing',
    priorRole: 'SVP, Global Operations',
    placedRole: 'Chief Supply Chain Officer',
    timeline: '10 weeks',
    uplift: '+26%',
    quote: 'We made the scale of the supply chain remit clear before the first board conversation. The final offer matched the transformation responsibility and regional scope.',
  },
  {
    id: 'MANDATE-ME-892',
    hubs: ['Middle East', 'Asia-Pacific'],
    location: 'Dubai / Singapore',
    sector: 'Sovereign & Institutional Finance',
    priorRole: 'Regional Chief Digital Officer',
    placedRole: 'SVP of Digital Transformation',
    timeline: '12 weeks',
    uplift: '+31%',
    quote: 'The positioning connected technology delivery to institutional priorities and operating risk. I could assess the opportunity on mandate, authority, and total reward.',
  },
]

export default function ConfidentialDossiers({ config }: { config?: SiteBuilderSectionConfig }) {
  const [activeHub, setActiveHub] = useState<HubFilter>('All')
  const visibleDossiers = activeHub === 'All'
    ? DOSSIERS
    : DOSSIERS.filter((dossier) => dossier.hubs.includes(activeHub))

  return (
    <section id="confidential-dossiers" className="border-t border-hairline bg-alabaster py-12 md:py-16">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{config?.eyebrow || 'Confidential executive dossiers'}</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {config?.heading || 'Outcomes, presented with discretion.'}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
            {config?.body || 'Review representative placements by global hub. Names and identifying details are withheld, and each example is illustrative.'}
          </p>
          <p className="mt-2 text-xs text-charcoal/50">
            Timelines, compensation changes, and executive perspectives are sample outcomes, not attributable client records.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter dossiers by global hub">
          {HUB_FILTERS.map((hub) => (
            <button
              key={hub}
              type="button"
              role="tab"
              aria-selected={activeHub === hub}
              onClick={() => setActiveHub(hub)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                activeHub === hub
                  ? 'border-ink bg-ink text-white'
                  : 'border-hairline bg-white text-charcoal/65 hover:border-ink/35 hover:text-ink'
              }`}
            >
              {hub}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeHub}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-7 grid gap-5 md:grid-cols-2"
          >
            {visibleDossiers.map((dossier) => (
              <motion.article
                key={dossier.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="relative overflow-hidden rounded-2xl border border-hairline bg-white p-5 shadow-[0_24px_70px_-52px_rgba(10,10,10,0.42)] sm:p-7"
              >
                <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-full border-b border-l border-hairline bg-alabaster/60" />

                <div className="relative flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal/45">
                      Confidential executive dossier
                    </p>
                    <p className="mt-1.5 font-mono text-xs font-semibold tracking-wide text-ink">{dossier.id}</p>
                    <p className="mt-1 text-xs text-charcoal/55">{dossier.sector}</p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-emerald-700/15 bg-emerald-700/[0.05] px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-emerald-800">
                    <LockKeyhole size={11} /> Identity protected
                  </div>
                </div>

                <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-alabaster px-3 py-1.5 text-[10px] font-semibold text-charcoal/70">
                    <BadgeCheck size={14} className="text-emerald-700" />
                    Hub verified: {dossier.hubs.join(' + ')}
                  </div>
                  <span className="text-xs font-medium text-charcoal/55">{dossier.location}</span>
                </div>

                <div className="relative mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1.15fr] sm:items-center">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-charcoal/45">Prior role</p>
                    <p className="mt-1 text-sm leading-snug text-charcoal/70">{dossier.priorRole}</p>
                  </div>
                  <ArrowRight size={16} className="rotate-90 justify-self-start text-emerald-700 sm:rotate-0" />
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-800">Placed role</p>
                    <p className="mt-1 text-sm font-semibold leading-snug text-ink">{dossier.placedRole}</p>
                  </div>
                </div>

                <div className="relative mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-hairline bg-alabaster/70">
                  <div className="p-3.5">
                    <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-charcoal/50">
                      <Clock3 size={12} /> Timeline to offer
                    </p>
                    <p className="mt-1.5 font-serif text-xl font-semibold text-ink">{dossier.timeline}</p>
                  </div>
                  <div className="border-l border-hairline p-3.5">
                    <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-charcoal/50">
                      <BriefcaseBusiness size={12} /> Compensation uplift
                    </p>
                    <p className="mt-1.5 font-serif text-xl font-semibold text-emerald-800">{dossier.uplift}</p>
                    <p className="text-[10px] text-charcoal/50">Total compensation</p>
                  </div>
                </div>

                <blockquote className="relative mt-5 border-l-2 border-emerald-700/30 pl-4">
                  <p className="text-sm leading-relaxed text-charcoal/75">"{dossier.quote}"</p>
                  <footer className="mt-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-charcoal/45">
                    Executive perspective, illustrative
                  </footer>
                </blockquote>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
