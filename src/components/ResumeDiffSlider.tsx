import { useState, type PointerEvent as ReactPointerEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, Check, Globe2, GripVertical, ShieldCheck, TrendingUp } from 'lucide-react'
import { useBooking } from '../BookingContext'

type NarrativeOutcome = {
  result: string
  rationale: string
  signal: string
}

type ExecutiveCase = {
  id: string
  tab: string
  transition: string
  region: string
  beforeRole: string
  afterRole: string
  beforeBullets: string[]
  mandate: string
  outcomes: NarrativeOutcome[]
}

type ViewMode = 'before' | 'after'

const CASES: ExecutiveCase[] = [
  {
    id: 'industrials',
    tab: 'Global Industrials',
    transition: 'VP of Operations to Chief Operating Officer',
    region: 'North America / Global Industrials',
    beforeRole: 'VP of Operations',
    afterRole: 'Chief Operating Officer',
    beforeBullets: [
      'Managed daily production and operating performance across multiple manufacturing sites.',
      'Supervised plant leaders, workforce planning, and operating budgets.',
      'Worked with procurement and supply chain teams to address cost and delivery issues.',
      'Prepared operating updates for the executive team and supported annual planning.',
    ],
    mandate: 'Enterprise operator accountable for a $1.2B P&L, 12 plants, and 3,800 employees across North America.',
    outcomes: [
      {
        result: 'Improved EBITDA margin by 2.4 points through network redesign and procurement discipline.',
        signal: 'P&L accountability',
        rationale: 'Connects operating choices to enterprise economics.',
      },
      {
        result: 'Delivered $45M in annual savings while maintaining on-time service above 97%.',
        signal: 'Measured outcomes',
        rationale: 'Shows value creation without trading away execution quality.',
      },
      {
        result: 'Presented capital allocation, operating risk, and transformation milestones to the board.',
        signal: 'Board interface',
        rationale: 'Makes governance and capital judgment visible.',
      },
    ],
  },
  {
    id: 'financial-services',
    tab: 'Financial Services',
    transition: 'Senior Finance Director to Group CFO',
    region: 'UK & Europe / Financial Services',
    beforeRole: 'Senior Finance Director',
    afterRole: 'Group CFO',
    beforeBullets: [
      'Led financial planning, reporting, and controls for multiple business units.',
      'Managed annual budgets, forecasts, and monthly performance reviews.',
      'Partnered with business leaders on cost management and investment requests.',
      'Prepared financial packs for executive and regional leadership meetings.',
    ],
    mandate: 'Group finance leader over £1.4B in revenue and eight operating entities across UK and Europe.',
    outcomes: [
      {
        result: 'Released £62M in working capital and improved cash conversion by 11 days.',
        signal: 'Cash and capital',
        rationale: 'Demonstrates stewardship beyond accurate reporting.',
      },
      {
        result: 'Delivered £28M in sustainable margin improvement through pricing and cost governance.',
        signal: 'Enterprise value',
        rationale: 'Ties financial leadership to durable operating returns.',
      },
      {
        result: 'Established board reporting that links investment choices, liquidity, and return on capital.',
        signal: 'Board decision support',
        rationale: 'Frames finance as a source of strategic judgment.',
      },
    ],
  },
  {
    id: 'enterprise-saas',
    tab: 'Enterprise SaaS',
    transition: 'Regional Commercial Lead to SVP of Global Growth',
    region: 'Middle East & APAC / Enterprise SaaS',
    beforeRole: 'Regional Commercial Lead',
    afterRole: 'SVP of Global Growth',
    beforeBullets: [
      'Managed regional sales targets and commercial relationships across assigned markets.',
      'Led account planning, pipeline reviews, and quarterly sales forecasting.',
      'Coordinated with product and customer teams on regional requirements.',
      'Supported partner activity and enterprise customer renewals.',
    ],
    mandate: 'Global growth executive accountable for $420M in ARR across the Middle East and Asia-Pacific.',
    outcomes: [
      {
        result: 'Grew ARR by 31% across six priority markets and raised net revenue retention by 9 points.',
        signal: 'Growth with quality',
        rationale: 'Pairs expansion with durable customer economics.',
      },
      {
        result: 'Built an enterprise partner channel that contributed $58M in net-new ARR.',
        signal: 'Repeatable growth',
        rationale: 'Shows a scalable route to market, not isolated wins.',
      },
      {
        result: 'Aligned product, sales, and customer success around one global growth model.',
        signal: 'Enterprise leadership',
        rationale: 'Signals cross-functional authority beyond regional sales.',
      },
    ],
  },
]

function NarrativePanel({ executiveCase, mode }: { executiveCase: ExecutiveCase; mode: ViewMode }) {
  const isAfter = mode === 'after'

  return (
    <article
      className={`h-full min-w-0 p-5 sm:p-7 ${isAfter ? 'bg-obsidian text-white' : 'bg-stone-50 text-ink'}`}
    >
      <div className="flex items-start gap-3">
        <span className={`rounded-lg p-2.5 ${isAfter ? 'bg-emerald-verify/10 text-emerald-verify' : 'bg-charcoal/5 text-charcoal/45'}`}>
          {isAfter ? <TrendingUp size={18} /> : <BriefcaseBusiness size={18} />}
        </span>
        <div className="min-w-0">
          <p className={`text-[10px] font-bold uppercase tracking-[0.15em] ${isAfter ? 'text-emerald-verify' : 'text-charcoal/45'}`}>
            {isAfter ? 'After: Board-Ready Value Mandate' : 'Before: Operational Task List'}
          </p>
          <h3 className="mt-2 font-serif text-lg font-semibold leading-snug sm:text-xl">
            {isAfter ? executiveCase.afterRole : executiveCase.beforeRole}
          </h3>
          <p className={`mt-1 text-xs leading-relaxed ${isAfter ? 'text-white/50' : 'text-charcoal/50'}`}>
            {executiveCase.region}
          </p>
        </div>
      </div>

      {isAfter ? (
        <>
          <div className="mt-5 rounded-xl border border-emerald-verify/20 bg-white/[0.04] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-verify">
              Board-ready mandate
            </p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-white/90">{executiveCase.mandate}</p>
          </div>
          <ul className="mt-5 space-y-4">
            {executiveCase.outcomes.map((outcome) => (
              <li key={outcome.signal} className="border-l-2 border-emerald-verify/50 pl-3">
                <p className="text-sm leading-relaxed text-white/85">{outcome.result}</p>
                <div className="mt-2 inline-flex max-w-full items-start gap-1.5 rounded-full border border-emerald-verify/20 bg-emerald-verify/[0.08] px-2.5 py-1 text-[10px] leading-relaxed text-emerald-verify">
                  <ShieldCheck size={12} className="mt-0.5 shrink-0" />
                  <span><strong>{outcome.signal}:</strong> {outcome.rationale}</span>
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <ul className="mt-6 space-y-4">
          {executiveCase.beforeBullets.map((bullet) => (
            <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-charcoal/65">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal/25" />
              {bullet}
            </li>
          ))}
          <li className="border-t border-hairline pt-4 text-xs leading-relaxed text-charcoal/50">
            The scope is present, but ownership, commercial value, and board relevance remain implicit.
          </li>
        </ul>
      )}
    </article>
  )
}

export default function ResumeDiffSlider() {
  const { openConsultationRouter } = useBooking()
  const [activeId, setActiveId] = useState(CASES[0].id)
  const [split, setSplit] = useState(50)
  const [mobileMode, setMobileMode] = useState<ViewMode>('after')
  const [dragging, setDragging] = useState(false)
  const executiveCase = CASES.find((item) => item.id === activeId) ?? CASES[0]

  const chooseCase = (id: string) => {
    setActiveId(id)
    setSplit(50)
    setMobileMode('after')
  }

  const updateSplit = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const next = ((event.clientX - bounds.left) / bounds.width) * 100
    setSplit(Math.min(65, Math.max(35, next)))
  }

  const onDividerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault()
      setSplit((current) => Math.max(35, current - 2))
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault()
      setSplit((current) => Math.min(65, current + 2))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setSplit(35)
    } else if (event.key === 'End') {
      event.preventDefault()
      setSplit(65)
    }
  }

  return (
    <section id="resume-diff-slider" className="border-t border-hairline bg-white py-12 md:py-16">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Before and after narrative transformation</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Turn operating detail into a board-ready value mandate.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Compare the responsibility-led version with a sharper account of scope, commercial outcomes, and board relevance.
          </p>
          <p className="mt-3 text-xs text-charcoal/50">
            Illustrative examples. Figures show narrative structure, not client outcomes.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Executive transformation cases"
          className="mt-8 grid gap-2 sm:mt-10 sm:grid-cols-3"
        >
          {CASES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={executiveCase.id === item.id}
              onClick={() => chooseCase(item.id)}
              className={`rounded-xl border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                executiveCase.id === item.id
                  ? 'border-emerald-verify/50 bg-emerald-verify/[0.06]'
                  : 'border-hairline bg-white hover:border-ink/25'
              }`}
            >
              <span className={`block text-[10px] font-bold uppercase tracking-[0.13em] ${executiveCase.id === item.id ? 'text-emerald-800' : 'text-charcoal/50'}`}>
                {item.tab}
              </span>
              <span className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-ink">
                {item.transition} <ArrowRight size={14} className="shrink-0 text-charcoal/40" />
              </span>
              <span className="mt-1.5 flex items-center gap-1.5 text-xs text-charcoal/55">
                <Globe2 size={12} /> {item.region}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={executiveCase.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mt-5 overflow-hidden rounded-2xl border border-hairline shadow-[0_24px_60px_-40px_rgba(10,10,10,0.35)]"
          >
            <div className="hidden md:block">
              <div
                className="relative grid min-h-[520px] touch-pan-y"
                style={{ gridTemplateColumns: `${split}fr ${100 - split}fr` }}
                onPointerMove={updateSplit}
                onPointerUp={() => setDragging(false)}
                onPointerCancel={() => setDragging(false)}
              >
                <NarrativePanel executiveCase={executiveCase} mode="before" />
                <NarrativePanel executiveCase={executiveCase} mode="after" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/70 shadow-[0_0_0_1px_rgba(10,10,10,0.12)]"
                  style={{ left: `${split}%` }}
                />
                <button
                  type="button"
                  role="slider"
                  aria-label="Before and after comparison divider"
                  aria-valuemin={35}
                  aria-valuemax={65}
                  aria-valuenow={Math.round(split)}
                  aria-valuetext={`Before panel ${Math.round(split)} percent`}
                  onKeyDown={onDividerKeyDown}
                  onPointerDown={(event) => {
                    event.preventDefault()
                    event.currentTarget.setPointerCapture(event.pointerId)
                    setDragging(true)
                  }}
                  onPointerUp={() => setDragging(false)}
                  onPointerCancel={() => setDragging(false)}
                  className="absolute inset-y-0 z-20 flex w-10 -translate-x-1/2 cursor-col-resize touch-none items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700"
                  style={{ left: `${split}%` }}
                >
                  <span className="flex h-14 w-8 items-center justify-center rounded-full border border-hairline bg-white text-charcoal shadow-lg">
                    <GripVertical size={17} />
                  </span>
                </button>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-hairline bg-alabaster px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/50">
                <span>Drag or use arrow keys to compare</span>
                <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-emerald-700" /> Confidential examples</span>
              </div>
            </div>

            <div className="md:hidden">
              <div role="tablist" aria-label="Before or after narrative" className="grid grid-cols-2 gap-1 border-b border-hairline bg-alabaster p-2">
                {(['before', 'after'] as ViewMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={mobileMode === mode}
                    onClick={() => setMobileMode(mode)}
                    className={`rounded-lg px-3 py-2.5 text-xs font-semibold transition ${
                      mobileMode === mode
                        ? mode === 'after' ? 'bg-ink text-white' : 'bg-charcoal text-white'
                        : 'text-charcoal/60'
                    }`}
                  >
                    {mode === 'before' ? 'Before: Task list' : 'After: Value mandate'}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mobileMode}
                  initial={{ opacity: 0, x: mobileMode === 'after' ? 12 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: mobileMode === 'after' ? -12 : 12 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  <NarrativePanel executiveCase={executiveCase} mode={mobileMode} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-hairline bg-alabaster p-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-semibold text-ink">Make your mandate clear before the next search conversation.</p>
            <p className="mt-1 text-sm text-charcoal/65">Request a confidential positioning review for your own executive narrative.</p>
          </div>
          <button
            type="button"
            onClick={() => openConsultationRouter({
              source: 'transformations',
              focus: `Confidential positioning review: ${executiveCase.transition}`,
              context: `Reference case: ${executiveCase.region}. Apply the same narrative structure to your executive record.`,
            })}
            className="btn-primary shrink-0"
          >
            Request a Review <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
