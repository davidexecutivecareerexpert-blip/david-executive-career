import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react'
import { useBooking } from '../BookingContext'

interface Question {
  id: string
  step: string
  prompt: string
  options: { label: string; sub: string; points: number; tierHint?: string }[]
}

const QUESTIONS: Question[] = [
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

export default function ReadinessDiagnostic() {
  const { openBooking } = useBooking()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, { label: string; points: number; tierHint?: string }>>({})
  const [completed, setCompleted] = useState(false)

  const handleSelect = (q: Question, opt: Question['options'][number]) => {
    const nextAnswers = { ...answers, [q.id]: opt }
    setAnswers(nextAnswers)

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1)
    } else {
      setCompleted(true)
    }
  }

  const reset = () => {
    setAnswers({})
    setCurrentStep(0)
    setCompleted(false)
  }

  const totalScore = Object.values(answers).reduce((acc, item) => acc + item.points, 0)
  const recommendedTier = answers.level?.tierHint || 'Full Executive Branding Suite'

  const getDiagnosis = (score: number) => {
    if (score >= 82) {
      return {
        badge: 'Boardroom Contender',
        summary:
          'You have strong foundational assets, but high-level retained search filters demand surgical narrative refinement to stand out for top-tier compensation.',
      }
    }
    if (score >= 62) {
      return {
        badge: 'High Potential — Narrative Gap Detected',
        summary:
          'Your leadership experience outweighs how it currently reads on paper. Restructuring your positioning around quantified P&L impact will unlock immediate interview traction.',
      }
    }
    return {
      badge: 'Critical Executive Repositioning Needed',
      summary:
        'Your current documents likely read as operational rather than strategic—causing ATS algorithms and executive headhunters to overlook your true seniority.',
    }
  }

  const diagnosis = getDiagnosis(totalScore)
  const activeQuestion = QUESTIONS[currentStep]

  return (
    <section id="diagnostic" className="py-20 md:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-4xl rounded-3xl border border-hairline bg-white/95 p-6 shadow-[0_24px_60px_-30px_rgba(10,10,10,0.12)] backdrop-blur-sm md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                <Sparkles size={14} /> Executive Career Diagnostic
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-charcoal md:text-3xl">
                Measure Your Boardroom &amp; ATS Readiness
              </h2>
            </div>
            {!completed && (
              <div className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">
                Question {currentStep + 1} of {QUESTIONS.length}
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!completed ? (
              <motion.div
                key={activeQuestion.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="pt-8"
              >
                <div className="mb-6 flex gap-2">
                  {QUESTIONS.map((q, idx) => (
                    <div
                      key={q.id}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        idx <= currentStep ? 'bg-charcoal' : 'bg-hairline'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/55">
                  {activeQuestion.step}
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-charcoal md:text-2xl">
                  {activeQuestion.prompt}
                </h3>

                <div className="mt-6 grid gap-3.5">
                  {activeQuestion.options.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelect(activeQuestion, opt)}
                      className="group flex items-center justify-between rounded-2xl border border-hairline bg-alabaster/60 p-4 text-left transition-all hover:border-charcoal hover:bg-white md:p-5"
                    >
                      <div>
                        <div className="font-medium text-charcoal group-hover:text-black">
                          {opt.label}
                        </div>
                        <div className="mt-1 text-sm text-charcoal/65">{opt.sub}</div>
                      </div>
                      <ArrowRight
                        size={18}
                        className="shrink-0 text-charcoal/40 transition-transform group-hover:translate-x-1 group-hover:text-charcoal"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="pt-8"
              >
                <div className="grid items-center gap-8 md:grid-cols-[200px_1fr]">
                  <div className="mx-auto flex flex-col items-center">
                    <div className="relative flex h-40 w-40 items-center justify-center">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                        <circle
                          cx="60"
                          cy="60"
                          r="52"
                          fill="none"
                          stroke="#E5E7EB"
                          strokeWidth="8"
                        />
                        <motion.circle
                          cx="60"
                          cy="60"
                          r="52"
                          fill="none"
                          stroke="#0A0A0A"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={326.7}
                          initial={{ strokeDashoffset: 326.7 }}
                          animate={{ strokeDashoffset: 326.7 - (326.7 * totalScore) / 100 }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                        />
                      </svg>
                      <div className="absolute text-center">
                        <span className="font-serif text-4xl font-bold text-charcoal">
                          {totalScore}
                        </span>
                        <span className="block text-[11px] font-semibold uppercase tracking-widest text-charcoal/50">
                          / 100 Score
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700/10 px-3 py-1 text-xs font-semibold text-emerald-800">
