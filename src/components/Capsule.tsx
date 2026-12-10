import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, FileText, Linkedin, Mail, Mic, Lock } from 'lucide-react'
import Reveal from './Reveal'
import { useBooking } from '../BookingContext'

type Deliverable = { id: string; label: string; icon: typeof FileText }
const D: Record<string, Deliverable> = {
  resume: { id: 'resume', label: 'ATS Executive Resume', icon: FileText },
  linkedin: { id: 'linkedin', label: 'LinkedIn Authority Makeover', icon: Linkedin },
  cover: { id: 'cover', label: 'Cover Letter', icon: Mail },
  interview: { id: 'interview', label: '1-on-1 Interview Strategy', icon: Mic },
}

// NOTE: Prices and ROI figures are placeholders. Replace with your real pricing.
const tiers = [
  { id: 'resume', name: 'Executive Resume', price: 450, items: ['resume'], roi: 'Land more interviews with an ATS-proof narrative', roiFigure: '2-3x', tag: 'Essential' },
  { id: 'suite', name: 'Executive Suite', price: 890, items: ['resume', 'linkedin', 'cover'], roi: 'Be found by recruiters and consistent everywhere', roiFigure: '+$24K', tag: 'Most chosen' },
  { id: 'boardroom', name: 'C-Suite Boardroom', price: 1650, items: ['resume', 'linkedin', 'cover', 'interview'], roi: 'Negotiate from strength with a full launch plan', roiFigure: '+$48K', tag: 'Complete' },
]

export default function Capsule() {
  const [sel, setSel] = useState('suite')
  const [run, setRun] = useState(0) // bump to replay animation
  const { openBooking } = useBooking()
  const tier = useMemo(() => tiers.find((t) => t.id === sel)!, [sel])

  const pick = (id: string) => { setSel(id); setRun((r) => r + 1) }

  return (
    <section id="packages" className="border-t border-hairline bg-white py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Executive Career Capsule</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Choose your package. Watch your value assemble.</h2>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Tier selector */}
          <div className="space-y-3" role="radiogroup" aria-label="Package tier">
            {tiers.map((t) => (
              <button
                key={t.id}
                role="radio"
                aria-checked={sel === t.id}
                onClick={() => pick(t.id)}
                className={`flex w-full items-center justify-between rounded-xl border p-5 text-left transition ${
                  sel === t.id ? 'border-ink bg-ink text-white shadow-xl' : 'border-hairline bg-alabaster hover:border-ink/40'
                }`}
              >
                <div>
                  <p className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${sel === t.id ? 'text-white/60' : 'text-charcoal/50'}`}>{t.tag}</p>
                  <p className="mt-1 font-serif text-xl font-semibold">{t.name}</p>
                  <p className={`mt-1 text-xs ${sel === t.id ? 'text-white/65' : 'text-charcoal/60'}`}>{t.items.length} deliverable{t.items.length > 1 ? 's' : ''}</p>
                </div>
                <p className="font-serif text-2xl font-semibold">${t.price.toLocaleString()}</p>
              </button>
            ))}
          </div>

          {/* Glass capsule */}
          <div className="flex flex-col items-center">
            <div className="relative h-[430px] w-[250px]">
              <div className="absolute inset-0 rounded-[125px] border border-ink/15 bg-gradient-to-b from-white via-alabaster to-hairline/60 shadow-[inset_0_0_40px_rgba(255,255,255,0.9),0_40px_70px_-30px_rgba(10,10,10,0.35)]" />
              <div className="absolute left-5 top-8 h-72 w-5 rounded-full bg-white/80 blur-[2px]" />
              <div className="absolute inset-x-0 top-1/2 h-px bg-ink/10" />

              <div className="absolute inset-x-6 bottom-14 top-16 flex flex-col-reverse justify-start gap-2 overflow-hidden">
                <AnimatePresence>
                  {tier.items.map((id, i) => {
                    const d = D[id]
                    const Icon = d.icon
                    return (
                      <motion.div
                        key={run + id}
                        initial={{ y: -320, opacity: 0, rotate: i % 2 ? 6 : -6 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 130, damping: 14, delay: 0.15 + i * 0.28 }}
                        className="flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-2 text-[11px] font-semibold shadow-sm"
                      >
                        <Icon size={14} className="shrink-0 text-emerald-verify" />
                        <span className="leading-tight">{d.label}</span>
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
                className="mt-8 w-full max-w-md rounded-xl border border-hairline bg-alabaster p-6 text-center"
              >
                <p className="eyebrow">Estimated career ROI</p>
                <p className="mt-2 font-serif text-5xl font-semibold">{tier.roiFigure}</p>
                <p className="mt-2 text-sm text-charcoal/75">{tier.roi}</p>
                <p className="mt-1 text-[11px] text-charcoal/45">Illustrative. Results vary by role and market.</p>
                <ul className="mt-4 space-y-1.5 text-left text-sm">
                  {tier.items.map((id) => (
                    <li key={id} className="flex items-center gap-2"><CheckCircle2 size={15} className="text-emerald-verify" />{D[id].label}</li>
                  ))}
                </ul>
                <button onClick={() => openBooking(tier.name)} className="btn-primary mt-6 w-full">
                  Book {tier.name} · ${tier.price.toLocaleString()}
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
