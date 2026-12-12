import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { useBooking } from '../BookingContext'

const STAGES = [
  {
    number: '01',
    title: 'Discovery & Mandate',
    deliverable: 'A decision-grade mandate brief defining target roles, market scope, leadership proof, and confidential constraints.',
    impact: 'Turns an unfocused career search into a precise executive positioning mandate.',
    advantage: 'Search partners can immediately understand where your leadership record belongs.',
  },
  {
    number: '02',
    title: 'P&L & Board Framing',
    deliverable: 'A board-level evidence architecture covering capital authority, EBITDA, cash flow, risk, and enterprise outcomes.',
    impact: 'Moves the narrative from operational responsibility to fiduciary and commercial authority.',
    advantage: 'Retained search teams can compare your economic impact against the mandate with confidence.',
  },
  {
    number: '03',
    title: 'Search Taxonomy',
    deliverable: 'A precise executive taxonomy connecting sector, operating model, geography, and transformation capability.',
    impact: 'Makes your leadership proposition searchable, classifiable, and easy to remember.',
    advantage: 'You appear in the right retained-search queries instead of disappearing behind generic titles.',
  },
  {
    number: '04',
    title: '360° Brand Ecosystem',
    deliverable: 'One consistent executive narrative across resume, LinkedIn, board biography, pitch letter, and outreach.',
    impact: 'Creates market credibility through repetition, precision, and evidence-led consistency.',
    advantage: 'Every stakeholder receives the same high-authority leadership story.',
  },
  {
    number: '05',
    title: 'Offer & Board Leverage',
    deliverable: 'A total-reward and mandate negotiation framework covering base, bonus, equity, sign-on, authority, and governance.',
    impact: 'Protects long-term value while preserving the strategic clarity of the appointment.',
    advantage: 'You negotiate from mandate economics, not from a single headline number.',
  },
] as const

const spring = { type: 'spring' as const, stiffness: 90, damping: 22, mass: 1.1 }

export default function ExecutiveOrbitDial() {
  const { openBooking } = useBooking()
  const [active, setActive] = useState(0)
  const stage = STAGES[active]
  const ringAngle = useMemo(() => -active * 72, [active])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % STAGES.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [])

  const move = (direction: -1 | 1) =>
    setActive((current) => (current + direction + STAGES.length) % STAGES.length)

  return (
    <section className="border-t border-hairline bg-obsidian py-12 text-white md:py-16">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-white/45">The executive positioning system</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Five stages. One coherent path to boardroom authority.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/60">
            Rotate the dial to inspect the sequence that turns a career history into a defensible executive mandate.
          </p>
        </div>

        <div className="mt-8 grid items-center gap-8 md:mt-10 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="relative z-20 pointer-events-auto mx-auto flex w-full max-w-[470px] flex-col items-center">
            <div className="relative h-[340px] w-[340px] sm:h-[380px] sm:w-[380px]">
              <div className="absolute inset-[-18px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.16),rgba(16,185,129,0.04)_42%,transparent_68%)] blur-xl" />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360, scale: [0.96, 1.06, 0.96], opacity: [0.28, 0.68, 0.28] }}
                transition={{ rotate: { duration: 18, repeat: Infinity, ease: 'linear' }, scale: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }, opacity: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' } }}
                className="absolute -inset-7 rounded-full bg-[conic-gradient(from_45deg,transparent_0deg,rgba(16,185,129,0.04)_42deg,rgba(52,211,153,0.62)_78deg,rgba(255,255,255,0.28)_88deg,transparent_122deg,rgba(16,185,129,0.12)_200deg,rgba(52,211,153,0.48)_242deg,transparent_286deg)] blur-md"
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: -360, scale: [1.02, 0.94, 1.02], opacity: [0.18, 0.48, 0.18] }}
                transition={{ rotate: { duration: 25, repeat: Infinity, ease: 'linear' }, scale: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }, opacity: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' } }}
                className="absolute -inset-12 rounded-full bg-[conic-gradient(from_210deg,transparent_0deg,rgba(16,185,129,0.38)_58deg,transparent_104deg,rgba(255,255,255,0.16)_146deg,transparent_190deg,rgba(5,150,105,0.42)_238deg,transparent_286deg)] blur-xl"
              />
              <div className="absolute inset-0 rounded-full border border-emerald-verify/25 shadow-[0_0_70px_-30px_rgba(16,185,129,0.55)]" />

              <motion.div
                animate={{ rotate: ringAngle }}
                transition={spring}
                className="absolute inset-0 rounded-full"
                aria-label="Executive positioning stages"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-[18px] rounded-full border border-white/10"
                  style={{
                    background:
                      'repeating-conic-gradient(from -1deg, rgba(255,255,255,0.22) 0deg 0.8deg, transparent 0.8deg 15deg)',
                    maskImage: 'radial-gradient(circle, transparent 0 86%, black 86% 87%, transparent 87%)',
                  }}
                />
                {STAGES.map((item, index) => {
                  const angle = index * 72
                  const selected = active === index
                  return (
                    <div
                      key={item.number}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        '--orbit-radius': 'clamp(152px, 40vw, 172px)',
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(var(--orbit-radius) * -1))`,
                      } as CSSProperties}
                    >
                      <motion.button
                        type="button"
                        onClick={() => setActive(index)}
                        aria-label={`Show stage ${item.number}: ${item.title}`}
                        aria-pressed={selected}
                        animate={{ rotate: -ringAngle - angle }}
                        transition={spring}
                        className={`relative z-20 pointer-events-auto flex h-[92px] w-[92px] cursor-pointer items-center justify-center rounded-full border text-center shadow-xl transition ${
                          selected
                            ? 'border-emerald-verify bg-emerald-verify text-ink shadow-[0_0_35px_rgba(16,185,129,0.45)]'
                            : 'border-white/15 bg-[#15191E] text-white hover:border-emerald-verify/55 hover:bg-[#1B2127]'
                        }`}
                      >
                        <span className="px-2">
                          <span className="block font-serif text-lg font-semibold">{item.number}</span>
                          <span className="mt-1 block text-[9px] font-semibold uppercase leading-tight tracking-[0.08em]">
                            {item.title}
                          </span>
                        </span>
                      </motion.button>
                    </div>
                  )
                })}
              </motion.div>

              <div className="absolute inset-[86px] flex items-center justify-center rounded-full border border-white/15 bg-[#0B0D10] shadow-[inset_0_0_50px_rgba(255,255,255,0.025)] sm:inset-[96px]">
                <div className="text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">Active stage</p>
                  <motion.p
                    key={stage.number}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={spring}
                    className="mt-1 font-serif text-5xl font-semibold text-emerald-verify"
                  >
                    {stage.number}
                  </motion.p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/45">of 05</p>
                </div>
              </div>

              <div className="absolute left-1/2 top-[-10px] h-5 w-px -translate-x-1/2 bg-emerald-verify" />
              <div className="absolute left-1/2 top-[-19px] h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-verify shadow-[0_0_18px_rgba(16,185,129,0.8)]" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => move(-1)}
                className="relative z-20 pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-white/70 transition hover:border-white/40 hover:text-white"
              >
                <ArrowLeft size={14} /> Previous
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="relative z-20 pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-ink transition hover:bg-emerald-verify"
              >
                Roll Next Stage <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stage.number}
              initial={{ opacity: 0, x: 24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -18, scale: 0.98 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 pointer-events-auto overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-7 shadow-[0_35px_90px_-55px_rgba(16,185,129,0.35)] sm:p-10"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Stage {stage.number}</p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight">{stage.title}</h3>
                </div>
                <RotateCcw size={23} className="shrink-0 text-white/25" />
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">Executive deliverable</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{stage.deliverable}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">Strategic impact</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{stage.impact}</p>
                </div>
                <div className="rounded-xl border border-emerald-verify/20 bg-emerald-verify/[0.06] p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Retained search advantage</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{stage.advantage}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openBooking({
                  source: 'services',
                  focus: stage.title,
                  context: stage.deliverable,
                })}
                className="relative z-20 pointer-events-auto mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-emerald-verify"
              >
                Start This Stage <ArrowRight size={15} />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
