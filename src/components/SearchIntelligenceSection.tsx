import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, BriefcaseBusiness, Network, SearchCheck, Target } from 'lucide-react'
import Reveal from './Reveal'

const PILLARS = [
  {
    title: 'Mandate Relevance',
    standard: 34,
    dossier: 98,
    detail: 'The dossier names the exact enterprise problem, leadership remit, and market context attached to the mandate.',
    Icon: Target,
  },
  {
    title: 'Executive Taxonomy',
    standard: 42,
    dossier: 96,
    detail: 'Search-ready language connects the leader to sector, operating-model, and board-level classifications.',
    Icon: Network,
  },
  {
    title: 'Commercial Evidence',
    standard: 38,
    dossier: 95,
    detail: 'P&L, EBITDA, capital, growth, and transformation outcomes establish scale and decision authority.',
    Icon: BarChart3,
  },
  {
    title: 'Leadership Scope',
    standard: 54,
    dossier: 94,
    detail: 'Team scale, geographic reach, governance exposure, and stakeholder complexity prove enterprise readiness.',
    Icon: BriefcaseBusiness,
  },
]

export default function SearchIntelligenceSection() {
  const [active, setActive] = useState(0)
  const pillar = PILLARS[active]
  const ActiveIcon = pillar.Icon

  return (
    <section className="border-t border-hairline bg-alabaster py-12 md:py-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Search intelligence</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            How executive search scores relevance before the interview.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
            Select a pillar to compare how a standard executive CV and a positioned executive dossier perform across the four filters that shape shortlists.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 md:mt-10 md:gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {PILLARS.map(({ title, Icon }, index) => (
              <button
                key={title}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={active === index}
                className={`relative z-20 pointer-events-auto flex items-center gap-4 rounded-xl border p-5 text-left transition ${
                  active === index ? 'border-ink bg-ink text-white shadow-lg' : 'border-hairline bg-white text-ink hover:border-charcoal'
                }`}
              >
                <span className={`rounded-lg p-2 ${active === index ? 'bg-white/10 text-emerald-verify' : 'bg-alabaster text-charcoal/65'}`}>
                  <Icon size={19} />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{title}</span>
                  <span className={`mt-1 block text-xs ${active === index ? 'text-white/55' : 'text-charcoal/55'}`}>
                    {index === active ? 'Currently reviewing' : 'Review this scoring pillar'}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-20 pointer-events-auto rounded-2xl border border-hairline bg-white p-7 shadow-[0_30px_80px_-50px_rgba(10,10,10,0.5)] sm:p-10"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-emerald-verify/10 p-3 text-emerald-verify"><ActiveIcon size={22} /></span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">Scoring pillar {active + 1} of 4</p>
                <h3 className="mt-1 text-2xl font-semibold">{pillar.title}</h3>
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-charcoal/70">{pillar.detail}</p>

            <div className="mt-9 space-y-7">
              <div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/55">Standard Executive CV</p>
                    <p className="mt-1 text-xs text-charcoal/45">Generic framing · limited search relevance</p>
                  </div>
                  <span className="font-serif text-3xl font-semibold text-charcoal/55">{pillar.standard}%</span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-hairline">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pillar.standard}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-charcoal/45"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-verify">Positioned Executive Dossier</p>
                    <p className="mt-1 text-xs text-charcoal/45">Mandate-aligned · evidence-led · board-ready</p>
                  </div>
                  <span className="font-serif text-3xl font-semibold text-emerald-verify">{pillar.dossier}%</span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-emerald-verify/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pillar.dossier}%` }}
                    transition={{ duration: 0.9, delay: 0.08, ease: 'easeOut' }}
                    className="h-full rounded-full bg-emerald-verify"
                  />
                </div>
              </div>
            </div>

            <div className="mt-9 flex items-center gap-3 rounded-xl bg-obsidian px-5 py-4 text-white">
              <SearchCheck size={19} className="text-emerald-verify" />
              <p className="text-sm"><strong className="font-semibold">Executive search result:</strong> 96% overall dossier match vs. 42% standard CV match.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
