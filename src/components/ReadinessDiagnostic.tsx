import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react'
import { useBooking } from '../BookingContext'
import type { SiteBuilderSectionConfig } from '../lib/siteBuilder'

const QUESTIONS = [
  {
    id: 'level',
    step: '01 / Leadership Tier',
    prompt: 'What is your current or target leadership level?',
    options: [
      { label: 'Senior Manager / Team Lead', sub: 'Transitioning toward Director or Regional Head', points: 18, tierHint: 'Executive Resume Architecture' },
      { label: 'Director / Vice President', sub: 'Leading multi-team strategy, budgets & P&L', points: 20, tierHint: 'Full Executive Branding Suite' },
      { label: 'C-Suite / Managing Director / Board', sub: 'Enterprise governance, M&A & board positioning', points: 22, tierHint: 'C-Suite & Boardroom Advisory' },
    ],
  },
  {
    id: 'metrics',
    step: '02 / Quantified ROI',
    prompt: 'How clearly does your current resume quantify business impact?',
    options: [
      { label: 'Mostly day-to-day responsibilities', sub: 'Lists duties rather than revenue, savings, or scale', points: 8 },
      { label: 'A few numbers mixed with job duties', sub: 'Some percentages, but lacks boardroom framing', points: 16 },
      { label: 'Strong P&L, revenue, and transformation metrics', sub: 'Every bullet proves measurable leadership ROI', points: 26 },
    ],
  },
  {
    id: 'linkedin',
    step: '03 / Executive Digital Footprint',
    prompt: 'How aligned is your LinkedIn profile with your target role?',
    options: [
      { label: 'Outdated or minimal summary', sub: 'Not optimized for retained executive search filters', points: 8 },
      { label: 'Updated job titles, generic headline', sub: 'Receives occasional recruiter views but few top roles', points: 17 },
      { label: 'Cohesive executive brand narrative', sub: 'Positioned as an authority in your global sector', points: 26 },
    ],
  },
  {
    id: 'market',
    step: '04 / Target Market Scope',
    prompt: 'Where are you targeting your next executive move?',
    options: [
      { label: 'National / Regional Leadership', sub: 'Top domestic enterprises & conglomerates', points: 22 },
      { label: 'International / Cross-Border Markets', sub: 'North America, UK/Europe, Middle East, or Global Remote', points: 24 },
      { label: 'Board Advisory & Global C-Suite', sub: 'Retained search firms & private equity portfolios', points: 26 },
    ],
  },
]

export default function ReadinessDiagnostic({ config }: { config?: SiteBuilderSectionConfig }) {
  const { openConsultationRouter } = useBooking()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, { points: number; tierHint?: string }>>({})
  const [done, setDone] = useState(false)

  const pick = (id: string, opt: { points: number; tierHint?: string }) => {
    setAnswers((prev) => ({ ...prev, [id]: opt }))
    if (step < QUESTIONS.length - 1) setStep((s) => s + 1)
    else setDone(true)
  }

  const reset = () => {
    setAnswers({})
    setStep(0)
    setDone(false)
  }

  const score = Object.values(answers).reduce((sum, item) => sum + item.points, 0)
  const tier = answers.level?.tierHint || 'Full Executive Branding Suite'
  const summary =
    score >= 82
      ? 'Strong executive foundation, though retained search filters demand sharper boardroom framing to command top compensation.'
      : score >= 62
        ? 'Your leadership impact outweighs how it currently reads on paper. Restructuring around quantified P&L outcomes will improve interview traction.'
        : 'Your current documents read as operational rather than strategic, causing ATS filters and headhunters to overlook your seniority.'

  const active = QUESTIONS[step]

  return (
    <section id="diagnostic" className="py-12 md:py-16">
      <div className="container-x">
        <div className="mx-auto max-w-4xl rounded-3xl border border-hairline bg-white/95 p-6 shadow-sm backdrop-blur-sm md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                <Sparkles size={14} /> {config?.eyebrow || 'Executive Career Diagnostic'}
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-ink md:text-3xl">
                {config?.heading || 'Measure Your Boardroom & ATS Readiness'}
              </h2>
              {config?.body && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/65">{config.body}</p>}
            </div>
            {!done && (
              <span className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">
                Question {step + 1} of {QUESTIONS.length}
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="pt-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/55">{active.step}</p>
                <h3 className="mt-2 font-serif text-xl font-medium text-ink md:text-2xl">{active.prompt}</h3>
                <div className="mt-6 grid gap-3.5">
                  {active.options.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => pick(active.id, opt)}
                      className="group flex items-center justify-between rounded-2xl border border-hairline bg-alabaster/60 p-4 text-left transition hover:border-ink hover:bg-white md:p-5"
                    >
                      <div>
                        <div className="font-medium text-ink">{opt.label}</div>
                        <div className="mt-1 text-sm text-charcoal/65">{opt.sub}</div>
                      </div>
                      <ArrowRight size={18} className="shrink-0 text-charcoal/40 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-8">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700/10 px-3 py-1 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 size={14} /> Readiness Score: {score} / 100
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                      Recommended Path: {tier}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/75 md:text-base">
                      {summary}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openConsultationRouter({
                        source: 'diagnostic',
                        track: tier,
                        focus: `Executive career readiness, score ${score}/100`,
                        context: `Recommended advisory track: ${tier}. ${summary}`,
                      })}
                      className="btn-primary"
                    >
                      Book Private Audit <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2.5 text-sm font-medium text-charcoal hover:border-ink"
                    >
                      <RotateCcw size={14} /> Retake
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
