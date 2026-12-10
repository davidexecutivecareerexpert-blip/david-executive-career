import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Info } from 'lucide-react'
import Reveal from './Reveal'

type Tier = 'Senior Manager' | 'VP / Director' | 'C-Suite / Board'
type Mode = 'before' | 'after'

type Pin = { id: string; top: string; note: string }
type Doc = {
  name: string
  title: string
  summary: string
  bullets: string[]
  pins: Pin[]
}

const tiers: Tier[] = ['Senior Manager', 'VP / Director', 'C-Suite / Board']

const data: Record<Tier, Record<Mode, Doc>> = {
  'Senior Manager': {
    before: {
      name: 'J. Adeyemi',
      title: 'Senior Manager, Marketing',
      summary: 'Hardworking marketing professional with 9 years of experience seeking a challenging role in a dynamic company.',
      bullets: ['Responsible for managing the marketing team', 'Handled campaigns and social media', 'Worked with sales and other departments'],
      pins: [
        { id: 'a', top: '24%', note: 'Generic objective. No positioning, no proof, no target role.' },
        { id: 'b', top: '58%', note: 'Passive duties tell a reader what you were assigned, not what you achieved.' },
      ],
    },
    after: {
      name: 'J. Adeyemi',
      title: 'Senior Marketing Leader | Growth & Brand',
      summary: 'Growth marketer who scaled pipeline 3.1x and cut CAC 38% across 6 markets. Targeting Director of Marketing roles.',
      bullets: ['Led 14-person team; grew qualified pipeline from $6M to $18.6M in 24 months', 'Cut CAC 38% by rebuilding the paid and lifecycle funnel', 'Partnered with Sales to lift win rate from 19% to 27%'],
      pins: [
        { id: 'a', top: '24%', note: 'Positioning headline + quantified proof in the first two lines.' },
        { id: 'b', top: '58%', note: 'Replaced passive duties with $12.6M pipeline impact.' },
      ],
    },
  },
  'VP / Director': {
    before: {
      name: 'M. Okafor',
      title: 'Director of Operations',
      summary: 'Experienced operations director with a strong background in logistics and team leadership.',
      bullets: ['Oversaw daily operations across regions', 'Improved processes where possible', 'Reported to senior leadership'],
      pins: [
        { id: 'a', top: '24%', note: 'Vague strengths any candidate could claim.' },
        { id: 'b', top: '58%', note: 'No scale, no budget, no result. ATS finds nothing to match.' },
      ],
    },
    after: {
      name: 'M. Okafor',
      title: 'Director, Global Operations | P&L $180M',
      summary: 'Operations executive delivering $14M in annual savings across 4 continents. Seeking VP Operations at a global scale-up.',
      bullets: ['Owned $180M P&L and 300-person follow-the-sun organisation', 'Delivered $14M annual savings via network redesign in 18 months', 'Presented quarterly strategy to the executive committee and board'],
      pins: [
        { id: 'a', top: '24%', note: 'P&L ownership signals VP-level scope immediately.' },
        { id: 'b', top: '58%', note: 'Replaced passive duties with $14M revenue impact.' },
      ],
    },
  },
  'C-Suite / Board': {
    before: {
      name: 'A. Bello',
      title: 'Chief Financial Officer',
      summary: 'Seasoned finance leader with extensive experience in corporate finance, reporting and compliance.',
      bullets: ['Responsible for all financial functions', 'Worked closely with the CEO and board', 'Managed audits and investor relations'],
      pins: [
        { id: 'a', top: '24%', note: 'Reads like a job description, not a board-level value case.' },
        { id: 'b', top: '58%', note: 'Governance and capital impact are completely hidden.' },
      ],
    },
    after: {
      name: 'A. Bello',
      title: 'CFO | Capital Strategy, M&A & Board Governance',
      summary: 'Public-company CFO who led a $2.4B restructuring and 3 acquisitions. Targeting CFO/COO roles at global listed firms.',
      bullets: ['Led $2.4B capital restructuring; reduced cost of debt by 140 bps', 'Closed 3 acquisitions worth $610M with 22% EBITDA accretion', 'Advised Audit & Risk Committee; led investor roadshows across 3 continents'],
      pins: [
        { id: 'a', top: '24%', note: 'Board-ready positioning: capital, M&A, governance.' },
        { id: 'b', top: '58%', note: 'Replaced passive duties with $2.4B capital and 22% EBITDA impact.' },
      ],
    },
  },
}

export default function BeforeAfter() {
  const [tier, setTier] = useState<Tier>('VP / Director')
  const [mode, setMode] = useState<Mode>('after')
  const [pin, setPin] = useState<string | null>('b')

  const doc = data[tier][mode]
  const active = doc.pins.find((p) => p.id === pin)

  return (
    <section id="transformations" className="border-t border-hairline bg-white py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Transformations</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">See the same career, rewritten for the boardroom.</h2>
        </Reveal>

        <div className="mt-12 flex flex-col items-center gap-5">
          <div role="tablist" aria-label="Career tier" className="inline-flex flex-wrap justify-center rounded-full border border-hairline bg-alabaster p-1">
            {tiers.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tier === t}
                onClick={() => { setTier(t); setPin('b') }}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${tier === t ? 'bg-ink text-white' : 'text-charcoal hover:text-ink'}`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-full border border-hairline p-1" role="tablist" aria-label="Before or after">
            {(['before', 'after'] as Mode[]).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => setMode(m)}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  mode === m ? (m === 'after' ? 'bg-emerald-verify text-white' : 'bg-charcoal text-white') : 'text-charcoal/70'
                }`}
              >
                {m === 'before' ? 'Before (Generic Resume)' : 'After (David Executive Edition)'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
          {/* Resume preview */}
          <div className="relative mx-auto w-full max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={tier + mode}
                initial={{ opacity: 0, y: 14, rotateX: -4 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className={`relative rounded-xl border bg-white p-7 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.3)] sm:p-10 ${
                  mode === 'after' ? 'border-emerald-verify/40' : 'border-hairline'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold">{doc.name}</h3>
                    <p className={`mt-1 text-sm ${mode === 'after' ? 'font-semibold text-ink' : 'text-charcoal/70'}`}>{doc.title}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${mode === 'after' ? 'bg-emerald-verify/10 text-emerald-verify' : 'bg-red-50 text-red-600'}`}>
                    {mode === 'after' ? '97% ATS Match' : '41% ATS Match'}
                  </span>
                </div>
                <div className="my-6 h-px bg-hairline" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">Profile</p>
                <p className="mt-2 text-[15px] leading-relaxed text-charcoal">{doc.summary}</p>
                <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">Experience</p>
                <ul className="mt-3 space-y-3">
                  {doc.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] leading-snug text-charcoal">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />
                      {b}
                    </li>
                  ))}
                </ul>

                {doc.pins.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPin(p.id)}
                    aria-label={`Show why this section was rewritten (${p.id})`}
                    style={{ top: p.top }}
                    className="absolute right-1 z-10 sm:-right-3"
                  >
                    <span className="relative flex h-7 w-7 items-center justify-center">
                      {pin !== p.id && <span className="absolute inset-0 animate-ping rounded-full bg-ink/30" />}
                      <span className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white shadow ${pin === p.id ? 'bg-emerald-verify' : 'bg-ink'}`}>
                        {p.id === 'a' ? 1 : 2}
                      </span>
                    </span>
                  </button>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Callout */}
          <div className="lg:sticky lg:top-28">
            <div className="rounded-xl border border-hairline bg-alabaster p-7">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Info size={16} className="text-emerald-verify" /> Why we rewrote this
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={tier + mode + pin}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 font-serif text-2xl leading-snug"
                >
                  {active ? `“${active.note}”` : 'Tap a numbered pin on the resume.'}
                </motion.p>
              </AnimatePresence>
              <div className="mt-6 flex gap-2">
                {doc.pins.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPin(p.id)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${pin === p.id ? 'border-ink bg-ink text-white' : 'border-hairline bg-white text-charcoal'}`}
                  >
                    Callout {p.id === 'a' ? 1 : 2}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs text-charcoal/50">Illustrative sample resumes with fictional names and figures.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
