import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeDollarSign, Globe2, Landmark, Search } from 'lucide-react'
import { AuraReveal, AuraStaggerGroup, AuraStaggerItem } from '../AuraReveal'

const PILLARS = [
  {
    number: '01',
    title: 'Search Visibility',
    summary: 'Make mandate fit, scope, and executive taxonomy visible to retained search partners.',
    detail: 'A search-calibrated profile gives recruiters a clear reason to classify, shortlist, and present your record.',
    Icon: Search,
  },
  {
    number: '02',
    title: 'Boardroom Credibility',
    summary: 'Translate career outcomes into P&L judgment, governance, and enterprise authority.',
    detail: 'Board-ready evidence connects commercial decisions to risk, capital, and durable value creation.',
    Icon: Landmark,
  },
  {
    number: '03',
    title: 'Cross-Border Reach',
    summary: 'Make regional achievements legible to leadership teams across major global markets.',
    detail: 'A portable narrative preserves local depth while presenting scope in universally credible measures.',
    Icon: Globe2,
  },
  {
    number: '04',
    title: 'Compensation Leverage',
    summary: 'Ground base, bonus, equity, and sign-on discussions in the economics of the mandate.',
    detail: 'A defensible value thesis protects total reward without weakening the role’s strategic clarity.',
    Icon: BadgeDollarSign,
  },
] as const

export default function HomeAccelerationMatrix() {
  const [active, setActive] = useState(0)

  return (
    <section className="border-t border-hairline bg-alabaster py-12 md:py-16">
      <div className="container-x">
        <AuraReveal beat={2} variant="glide-right" className="max-w-3xl">
          <p className="eyebrow">Executive mobility framework</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Four Pillars of Executive Mobility</h2>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
            Four connected capabilities determine whether a strong career becomes a visible, credible, and well-valued leadership mandate.
          </p>
        </AuraReveal>

        <AuraStaggerGroup className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline md:mt-10 md:grid-cols-2">
          {PILLARS.map(({ number, title, summary, detail, Icon }, index) => (
            <AuraStaggerItem key={number}>
              <motion.button
                type="button"
                onClick={() => setActive(index)}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className={`relative z-20 flex min-h-[250px] w-full cursor-pointer pointer-events-auto flex-col p-7 text-left transition sm:p-9 ${
                  active === index ? 'bg-ink text-white shadow-[inset_0_0_0_1px_rgba(16,185,129,0.45)]' : 'bg-white text-ink hover:bg-white/95'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-serif text-3xl ${active === index ? 'text-white/20' : 'text-charcoal/20'}`}>{number}</span>
                  <span className={`rounded-xl border p-3 ${active === index ? 'border-white/10 text-emerald-verify' : 'border-hairline text-charcoal/65'}`}>
                    <Icon size={20} />
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${active === index ? 'text-white/65' : 'text-charcoal/65'}`}>{summary}</p>
                <div className={`mt-auto flex items-center gap-2 pt-6 text-xs font-semibold uppercase tracking-[0.14em] ${active === index ? 'text-emerald-verify' : 'text-charcoal/45'}`}>
                  {active === index ? detail : 'Select to inspect'} <ArrowUpRight size={14} />
                </div>
              </motion.button>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>
      </div>
    </section>
  )
}
