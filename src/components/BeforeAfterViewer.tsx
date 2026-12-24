import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, Crown, Search, TrendingUp, type LucideIcon } from 'lucide-react'
import Reveal from './Reveal'
import { caseStudies, type PinKind, type PinTarget, type Pin } from '../data/sampleResumes'

type Mode = 'before' | 'after'

const KIND: Record<PinKind, { label: string; Icon: LucideIcon; dot: string }> = {
  ats: { label: 'ATS keywords', Icon: Search, dot: 'bg-ink' },
  leadership: { label: 'Executive leadership framing', Icon: Crown, dot: 'bg-charcoal' },
  roi: { label: 'Quantified ROI', Icon: TrendingUp, dot: 'bg-emerald-verify' },
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function Highlighted({ text, words, on }: { text: string; words: string[]; on: boolean }) {
  if (!on || !words.length) return <>{text}</>
  const re = new RegExp(`(${words.map(escapeRe).join('|')})`, 'gi')
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded bg-emerald-verify/15 px-0.5 text-ink underline decoration-emerald-verify/70 underline-offset-2">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

function Pinned({ target, pins, active, onPick, children }: {
  target: PinTarget; pins: Pin[]; active: string | null; onPick: (id: string) => void; children: ReactNode
}) {
  const here = pins.filter((p) => p.target === target)
  return (
    <div className="relative">
      {children}
      {here.map((p, i) => {
        const isActive = active === p.id
        const num = pins.indexOf(p) + 1
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onPick(p.id)}
            aria-label={`${KIND[p.kind].label} callout ${num}`}
            aria-pressed={isActive}
            style={{ top: i * 30 }}
            className="absolute -right-6 -top-0.5 z-30 pointer-events-auto sm:-right-8"
          >
            <span className="relative flex h-7 w-7 items-center justify-center">
              {!isActive && <span className="absolute inset-0 animate-ping rounded-full bg-ink/25" />}
              <span className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white shadow ${isActive ? 'bg-emerald-verify' : KIND[p.kind].dot}`}>
                {num}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default function BeforeAfterViewer() {
  const [caseId, setCaseId] = useState(caseStudies[1].id)
  const [mode, setMode] = useState<Mode>('after')
  const cs = useMemo(() => caseStudies.find((c) => c.id === caseId)!, [caseId])
  const [pinId, setPinId] = useState<string | null>(cs.pins[1].id)

  useEffect(() => { setPinId(cs.pins[1].id) }, [cs])

  const selectCase = (id: string) => {
    const next = caseStudies.find((item) => item.id === id)
    if (!next) return
    setCaseId(id)
    setPinId(next.pins[1]?.id ?? next.pins[0]?.id ?? null)
  }

  const selectMode = (nextMode: Mode) => {
    setMode(nextMode)
    setPinId(nextMode === 'after' ? cs.pins[1]?.id ?? cs.pins[0]?.id ?? null : null)
  }

  const doc = cs[mode]
  const activePin = cs.pins.find((p) => p.id === pinId) ?? null
  const showAts = mode === 'after' && activePin?.kind === 'ats'
  const pins = mode === 'after' ? cs.pins : []
  const ActiveIcon = activePin ? KIND[activePin.kind].Icon : Search

  return (
    <section id="transformations" className="border-t border-hairline bg-white py-12 md:py-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Transformations</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">See the same career, rewritten for the boardroom.</h2>
        </Reveal>

        <div className="mt-8 flex flex-col items-center gap-5 md:mt-10">
          <div role="tablist" aria-label="Resume template" className="relative z-30 pointer-events-auto inline-flex flex-wrap justify-center rounded-full border border-hairline bg-alabaster p-1">
            {caseStudies.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={caseId === c.id}
                onClick={() => selectCase(c.id)}
                className={`relative z-30 pointer-events-auto rounded-full px-5 py-2.5 text-sm font-medium transition ${caseId === c.id ? 'bg-ink text-white' : 'text-charcoal hover:text-ink'}`}
              >
                {c.name.split(' ')[0]} · {c.roleLabel.split(/ of | & /)[0].replace('Chief Financial Officer','CFO').replace('Chief Product','CPO')}
              </button>
            ))}
          </div>

          <div className="relative z-30 pointer-events-auto inline-flex flex-wrap justify-center rounded-full border border-hairline p-1" role="tablist" aria-label="Before or after">
            {(['before', 'after'] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => selectMode(m)}
                className={`relative z-30 pointer-events-auto rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  mode === m ? (m === 'after' ? 'bg-emerald-verify text-white' : 'bg-charcoal text-white') : 'text-charcoal/70'
                }`}
              >
                {m === 'before' ? 'Before (Generic CV)' : 'After (Executive Edition)'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid items-start gap-6 md:mt-10 md:gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="relative z-30 pointer-events-auto mx-auto w-full max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={cs.id + mode}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`relative z-30 pointer-events-auto rounded-xl border bg-white p-7 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.3)] pr-10 sm:p-10 ${
                  mode === 'after' ? 'border-emerald-verify/40' : 'border-hairline'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold">{cs.name}</h3>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-charcoal/55">{cs.roleLabel}</p>
                    <p className="mt-1 text-[11px] text-charcoal/45">{cs.location}</p>
                  </div>
                  <span className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold ${mode === 'after' ? 'bg-emerald-verify/10 text-emerald-verify' : 'bg-red-50 text-red-600'}`}>
                    {mode === 'after' ? cs.atsAfter : cs.atsBefore}% ATS Match
                  </span>
                </div>

                <div className="my-5 h-px bg-hairline" />

                <Pinned target="headline" pins={pins} active={pinId} onPick={setPinId}>
                  <p className={`text-[15px] leading-snug ${mode === 'after' ? 'font-semibold text-ink' : 'text-charcoal/70'}`}>
                    <Highlighted text={doc.headline} words={cs.atsKeywords} on={showAts} />
                  </p>
                </Pinned>

                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                  {mode === 'after' ? 'Executive Profile' : 'Professional Profile'}
                </p>
                <Pinned target="summary" pins={pins} active={pinId} onPick={setPinId}>
                  <p className="mt-2 text-[15px] leading-relaxed text-charcoal">
                    <Highlighted text={doc.summary} words={cs.atsKeywords} on={showAts} />
                  </p>
                </Pinned>

                {doc.boardSummary && (
                  <div className="mt-6 rounded-lg border border-emerald-verify/25 bg-emerald-verify/[0.045] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-verify">Board & P&L Summary</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-charcoal">{doc.boardSummary}</p>
                  </div>
                )}

                {doc.metrics && (
                  <div className="mt-5 grid gap-2 sm:grid-cols-3">
                    {doc.metrics.map((metric) => (
                      <div key={metric} className="rounded-lg bg-ink px-3 py-3 text-center text-[11px] font-semibold text-white">
                        {metric}
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">Career Achievements</p>
                <ul className="mt-3 space-y-3">
                  {doc.bullets.map((b, i) => (
                    <li key={b}>
                      <Pinned target={`b${i}` as PinTarget} pins={pins} active={pinId} onPick={setPinId}>
                        <div className="flex gap-3 text-[15px] leading-snug text-charcoal">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />
                          <span><Highlighted text={b} words={cs.atsKeywords} on={showAts} /></span>
                        </div>
                      </Pinned>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-30 pointer-events-auto lg:sticky lg:top-28">
            <div className="rounded-xl border border-hairline bg-alabaster p-7">
              {mode === 'after' ? (
                <>
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <ActiveIcon size={16} className="text-emerald-verify" />
                    {activePin ? KIND[activePin.kind].label : 'Why we rewrote this'}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={pinId ?? 'none'}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 font-serif text-xl leading-snug sm:text-2xl"
                    >
                      {activePin ? activePin.note : 'Tap a numbered pin on the resume.'}
                    </motion.p>
                  </AnimatePresence>
                  {activePin?.kind === 'ats' && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cs.atsKeywords.map((k) => (
                        <span key={k} className="rounded-full border border-emerald-verify/30 bg-emerald-verify/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-verify">{k}</span>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {cs.pins.map((p, i) => {
                      const { Icon, label } = KIND[p.kind]
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPinId(p.id)}
                          className={`relative z-30 pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${pinId === p.id ? 'border-ink bg-ink text-white' : 'border-hairline bg-white text-charcoal'}`}
                        >
                          <Icon size={13} /> {i + 1}. {label}
                        </button>
                      )
                    })}
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-sm font-semibold text-red-600">
                    <AlertTriangle size={16} /> Why this version loses interviews
                  </div>
                  <ul className="mt-4 space-y-3">
                    {cs.beforeIssues.map((t) => (
                      <li key={t} className="flex gap-2 font-serif text-lg leading-snug">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-red-500" /> {t}
                      </li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => selectMode('after')} className="btn-primary relative z-30 pointer-events-auto mt-6">See the executive edition</button>
                </>
              )}
            </div>
            <p className="mt-4 text-xs text-charcoal/50">Client identities anonymized in accordance with strict executive NDA confidentiality.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
