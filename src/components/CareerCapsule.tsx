import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, FileText, Linkedin, Lock, Mail, Mic, UserSquare, type LucideIcon } from 'lucide-react'
import Reveal from './Reveal'
import { useBooking } from '../BookingContext'
import { DELIVERABLES, TIERS, type DeliverableId } from '../data/packages'

const ICONS: Record<DeliverableId, LucideIcon> = {
  resume: FileText, cover: Mail, linkedin: Linkedin, bio: UserSquare, interview: Mic,
}

export default function CareerCapsule() {
  const [sel, setSel] = useState('branding')
  const [run, setRun] = useState(0) // bump to replay the animation
  const { openBooking } = useBooking()
  const tier = useMemo(() => TIERS.find((t) => t.id === sel)!, [sel])
  // The outgoing panel stays mounted briefly during its exit animation; read the live selection so its button never opens the wrong tier.
  const liveTier = useRef(tier)
  liveTier.current = tier

  const pick = (id: string) => { setSel(id); setRun((r) => r + 1) }

  return (
    <section id="packages" className="border-t border-hairline bg-white py-12 md:py-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Executive Career Capsule</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Choose your engagement. Watch your value assemble.</h2>
          <p className="mt-5 text-charcoal/75">Every engagement is custom. Packages are available by consultation only.</p>
        </Reveal>

        <div className="mt-8 grid items-center gap-6 md:mt-10 md:gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-3" role="radiogroup" aria-label="Engagement tier">
            {TIERS.map((t) => (
              <button
                key={t.id}
                role="radio"
                aria-checked={sel === t.id}
                onClick={() => pick(t.id)}
                className={`block w-full rounded-xl border p-5 text-left transition ${
                  sel === t.id ? 'border-ink bg-ink text-white shadow-xl' : 'border-hairline bg-alabaster hover:border-ink/40'
                }`}
              >
                <p className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${sel === t.id ? 'text-white/60' : 'text-charcoal/50'}`}>{t.tag}</p>
                <p className="mt-1 font-serif text-xl font-semibold leading-snug">{t.name}</p>
                <p className={`mt-1 text-xs ${sel === t.id ? 'text-white/70' : 'text-charcoal/65'}`}>Target: {t.target}</p>
                <p className={`mt-3 text-[11px] font-semibold uppercase tracking-wider ${sel === t.id ? 'text-white/85' : 'text-charcoal/70'}`}>
                  Custom Engagement &bull; By Consultation Only
                </p>
              </button>
            ))}
          </div>

          <div className="flex flex-col items-center">
            <div className="relative h-[430px] w-[250px]">
              <div className="absolute inset-0 rounded-[125px] border border-ink/15 bg-gradient-to-b from-white via-alabaster to-hairline/60 shadow-[inset_0_0_40px_rgba(255,255,255,0.9),0_40px_70px_-30px_rgba(10,10,10,0.35)]" />
              <div className="absolute left-5 top-8 h-72 w-5 rounded-full bg-white/80 blur-[2px]" />
              <div className="absolute inset-x-0 top-1/2 h-px bg-ink/10" />

              <div className="absolute inset-x-6 bottom-14 top-16 flex flex-col-reverse justify-start gap-2 overflow-hidden">
                <AnimatePresence>
                  {tier.items.map((id, i) => {
                    const Icon = ICONS[id]
                    return (
                      <motion.div
                        key={run + id}
                        initial={{ y: -320, opacity: 0, rotate: i % 2 ? 6 : -6 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 130, damping: 14, delay: 0.15 + i * 0.28 }}
                        className="flex items-center gap-2 rounded-2xl border border-hairline bg-white px-3 py-2 text-[11px] font-semibold shadow-sm"
                      >
                        <Icon size={14} className="shrink-0 text-emerald-verify" />
                        <span className="leading-tight">{DELIVERABLES[id]}</span>
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </div>

              <motion.div
                key={'seal' + run}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + tier.items.length * 0.28 + 0.2, type: 'spring' }}
                className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white"
              >
                <Lock size={11} /> Sealed
              </motion.div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-8 w-full max-w-md rounded-xl border border-hairline bg-alabaster p-6"
              >
                <p className="eyebrow text-center">{tier.target}</p>
                <p className="mt-3 text-center font-serif text-2xl font-semibold leading-snug">{tier.name}</p>
                <p className="mt-2 text-center text-sm text-charcoal/75">{tier.outcome}</p>
                <p className="mt-4 rounded-full border border-hairline bg-white py-2 text-center text-xs font-semibold uppercase tracking-wider">
                  Custom Engagement &bull; By Consultation Only
                </p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {tier.items.map((id) => (
                    <li key={id} className="flex items-center gap-2"><CheckCircle2 size={15} className="shrink-0 text-emerald-verify" />{DELIVERABLES[id]}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openBooking({
                    source: 'services',
                    track: liveTier.current.name,
                    focus: liveTier.current.name,
                    context: `Selected advisory track for ${liveTier.current.target}.`,
                  })}
                  className="btn-primary mt-6 w-full"
                >
                  Request a Consultation
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
