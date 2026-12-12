import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Target } from 'lucide-react'
import { useBooking } from '../BookingContext'
import type { SiteBuilderSectionConfig } from '../lib/siteBuilder'

type DiagnosticOption = {
  label: string
  description: string
  points: 10 | 15 | 20
  gap: string
}

type DiagnosticQuestion = {
  id: string
  domain: string
  prompt: string
  options: DiagnosticOption[]
}

type DiagnosticAnswer = Pick<DiagnosticOption, 'points' | 'gap'>

const QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'narrative',
    domain: 'Board and C-suite narrative clarity',
    prompt: 'How quickly does your profile establish your authority with board directors and retained search partners?',
    options: [
      {
        label: 'It leads with responsibilities',
        description: 'The reader must infer your enterprise scope and decision authority.',
        points: 10,
        gap: 'Replace duty-led language with a clear account of mandate, scope, and board-level decisions.',
      },
      {
        label: 'It shows leadership, with an uneven story',
        description: 'Strong roles are visible, but the through-line is not yet distinctive.',
        points: 15,
        gap: 'Connect your leadership record to a consistent C-suite proposition.',
      },
      {
        label: 'It makes my board-level proposition immediate',
        description: 'Scope, authority, and strategic value are clear at first read.',
        points: 20,
        gap: 'Protect the clarity of your narrative as you tailor it to each mandate.',
      },
    ],
  },
  {
    id: 'enterprise-impact',
    domain: 'Quantifiable P&L and enterprise impact',
    prompt: 'How consistently do you prove enterprise value through financial outcomes and scale?',
    options: [
      {
        label: 'Few outcomes are quantified',
        description: 'The profile emphasizes activity more than financial impact.',
        points: 10,
        gap: 'Add defensible revenue, margin, cash, capital, and P&L measures to your strongest outcomes.',
      },
      {
        label: 'Some results are quantified',
        description: 'Metrics appear, but not consistently across roles or decisions.',
        points: 15,
        gap: 'Apply financial evidence consistently and explain the decisions behind the results.',
      },
      {
        label: 'Impact is quantified across my career',
        description: 'Scale, accountability, and measurable outcomes are easy to verify.',
        points: 20,
        gap: 'Keep the strongest enterprise measures prominent and relevant to each target role.',
      },
    ],
  },
  {
    id: 'discoverability',
    domain: 'Executive search and recruiter discoverability',
    prompt: 'How readily can retained search partners find and recognize you for the right mandate?',
    options: [
      {
        label: 'My profile is difficult to find',
        description: 'Titles, expertise, and target roles are not expressed in search language.',
        points: 10,
        gap: 'Align your headline, role history, and expertise terms with your target mandates.',
      },
      {
        label: 'I receive occasional relevant outreach',
        description: 'Visibility exists, but it does not reliably reach senior search partners.',
        points: 15,
        gap: 'Make your sector, scale, and leadership remit clearer to retained search firms.',
      },
      {
        label: 'The right search partners find me',
        description: 'My public profile reflects my scope and attracts relevant mandates.',
        points: 20,
        gap: 'Maintain a focused profile and reinforce it through targeted search relationships.',
      },
    ],
  },
  {
    id: 'negotiation',
    domain: 'Compensation and equity negotiation readiness',
    prompt: 'How prepared are you to assess and negotiate the full economics of an executive offer?',
    options: [
      {
        label: 'I mainly assess base salary',
        description: 'Equity, incentives, vesting, and transition terms receive less attention.',
        points: 10,
        gap: 'Prepare a total-reward view covering incentives, equity, vesting, and transition exposure.',
      },
      {
        label: 'I know the components, but need a strategy',
        description: 'I can compare packages, but have not set negotiation priorities.',
        points: 15,
        gap: 'Set clear priorities and evidence-based terms before entering offer discussions.',
      },
      {
        label: 'I can negotiate the complete package',
        description: 'I understand value, risk, and trade-offs across all major terms.',
        points: 20,
        gap: 'Recheck each term against mandate scope and current market evidence.',
      },
    ],
  },
  {
    id: 'global-mobility',
    domain: 'Cross-border and global hub mobility',
    prompt: 'How clearly can you present your fit for roles across North America, UK and Europe, the Middle East, and Asia-Pacific?',
    options: [
      {
        label: 'My experience reads as domestic',
        description: 'International scope and mobility are not evident in my positioning.',
        points: 10,
        gap: 'Show cross-border decisions, stakeholder range, and mobility preferences with specific evidence.',
      },
      {
        label: 'I have international experience to build on',
        description: 'My profile mentions global work, but does not yet connect it to target hubs.',
        points: 15,
        gap: 'Translate international assignments into a clear case for your priority global hubs.',
      },
      {
        label: 'My cross-border fit is clear',
        description: 'My experience and location preferences support credible global mandates.',
        points: 20,
        gap: 'Keep location preferences and market-specific experience current as targets change.',
      },
    ],
  },
]

export default function ExecutiveDiagnostic({ config }: { config?: SiteBuilderSectionConfig }) {
  const { openConsultationRouter } = useBooking()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, DiagnosticAnswer>>({})
  const [done, setDone] = useState(false)

  const activeQuestion = QUESTIONS[step]
  const score = Object.values(answers).reduce((total, answer) => total + answer.points, 0)
  const primaryGap = QUESTIONS.reduce<{
    domain: string
    points: number
    recommendation: string
  } | null>((lowest, question) => {
    const answer = answers[question.id]
    if (!answer || (lowest && answer.points >= lowest.points)) return lowest
    return { domain: question.domain, points: answer.points, recommendation: answer.gap }
  }, null)
  const progress = ((step + 1) / QUESTIONS.length) * 100

  const readout = primaryGap
    ? score >= 85
      ? `Your score of ${score}/100 reflects a strong executive proposition with credible evidence for senior mandates. Your primary leverage gap is ${primaryGap.domain}: ${primaryGap.recommendation} Addressing this point will make your case more decisive in the next retained-search conversation.`
      : score >= 70
        ? `Your score of ${score}/100 shows a credible foundation, though your positioning is not yet consistent across every executive signal. Your primary leverage gap is ${primaryGap.domain}: ${primaryGap.recommendation} Resolve this gap before presenting your case for a board or C-suite mandate.`
        : `Your score of ${score}/100 indicates that your executive scope is not yet translating into a persuasive market proposition. Your primary leverage gap is ${primaryGap.domain}: ${primaryGap.recommendation} Strengthen this evidence first to improve how decision-makers assess your mandate fit.`
    : ''

  const selectOption = (option: DiagnosticOption) => {
    setAnswers((current) => ({
      ...current,
      [activeQuestion.id]: { points: option.points, gap: option.gap },
    }))

    if (step === QUESTIONS.length - 1) {
      setDone(true)
    } else {
      setStep((current) => current + 1)
    }
  }

  const reset = () => {
    setAnswers({})
    setStep(0)
    setDone(false)
  }

  return (
    <section id="executive-diagnostic" className="scroll-mt-24 border-t border-hairline bg-alabaster py-12 md:py-16">
      <div className="container-x">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-hairline bg-white shadow-sm">
          <div className="border-b border-hairline bg-obsidian p-6 text-white sm:p-9">
            <div className="flex items-start gap-4">
              <span className="rounded-xl border border-white/10 bg-white/5 p-3 text-emerald-verify">
                <Target size={22} />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">
                  {config?.eyebrow || '60-second executive positioning diagnostic'}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                  {config?.heading || 'See where your next mandate can gain leverage.'}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
                  {config?.body || 'Answer five direct questions to assess your positioning across narrative, impact, search, reward, and global mobility.'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-9">
            {!done && (
              <div className="mb-7">
                <div className="mb-2 flex items-center justify-between gap-4 text-xs font-semibold text-charcoal/60">
                  <span>Question {step + 1} of {QUESTIONS.length}</span>
                  <span>{Math.round(progress)}% complete</span>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-hairline"
                  role="progressbar"
                  aria-label="Diagnostic progress"
                  aria-valuemin={0}
                  aria-valuemax={QUESTIONS.length}
                  aria-valuenow={step + 1}
                >
                  <motion.div
                    className="h-full rounded-full bg-emerald-verify"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                  />
                </div>
              </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              {!done ? (
                <motion.div
                  key={activeQuestion.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                    {activeQuestion.domain}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-ink sm:text-2xl">
                    {activeQuestion.prompt}
                  </h3>
                  <div className="mt-6 grid gap-3">
                    {activeQuestion.options.map((option) => (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => selectOption(option)}
                        aria-pressed={answers[activeQuestion.id]?.points === option.points}
                        className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-hairline bg-alabaster/60 p-4 text-left transition hover:border-emerald-700/50 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:p-5"
                      >
                        <span>
                          <span className="block font-semibold text-ink">{option.label}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-charcoal/65">{option.description}</span>
                        </span>
                        <ArrowRight
                          size={18}
                          className="shrink-0 text-charcoal/35 transition group-hover:translate-x-1 group-hover:text-emerald-700"
                        />
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((current) => current - 1)}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-charcoal/60 transition hover:text-ink"
                    >
                      <ArrowLeft size={15} /> Previous question
                    </button>
                  )}
                </motion.div>
              ) : primaryGap ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  aria-live="polite"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-700/10 px-4 py-2 text-sm font-semibold text-emerald-800">
                      <CheckCircle2 size={17} /> Executive Positioning Score: {score} / 100
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                    Your strategic readout
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
                    {readout}
                  </p>
                  <div className="mt-6 rounded-2xl border border-emerald-700/15 bg-emerald-700/[0.04] p-5">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">
                      <Target size={15} /> Primary leverage gap
                    </p>
                    <p className="mt-2 font-semibold text-ink">{primaryGap.domain}</p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{primaryGap.recommendation}</p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openConsultationRouter({
                        source: 'diagnostic',
                        focus: `Executive Positioning Diagnostic, score ${score}/100`,
                        context: `Primary leverage gap: ${primaryGap.domain}. ${primaryGap.recommendation}`,
                      })}
                      className="btn-primary"
                    >
                      Discuss My Results <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-3 text-sm font-semibold text-charcoal transition hover:border-ink hover:text-ink"
                    >
                      <RotateCcw size={15} /> Retake diagnostic
                    </button>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
