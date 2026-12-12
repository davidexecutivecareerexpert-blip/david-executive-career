import { BadgeDollarSign, Coins, Gem, HandCoins } from 'lucide-react'
import Reveal from './Reveal'

const COMPONENTS = [
  {
    title: 'Base',
    label: 'Market-aligned continuity',
    detail: 'Anchor the conversation in the role’s scope, required capability, and competitive market range.',
    Icon: BadgeDollarSign,
  },
  {
    title: 'Bonus',
    label: 'Performance-linked upside',
    detail: 'Define targets, timing, eligibility, and the commercial outcomes that should determine payout.',
    Icon: Coins,
  },
  {
    title: 'Equity',
    label: 'Enterprise-value alignment',
    detail: 'Assess grant size, vesting, performance conditions, dilution, and the value creation horizon.',
    Icon: Gem,
  },
  {
    title: 'Sign-On',
    label: 'Transition risk protection',
    detail: 'Address forfeited awards, relocation, transition costs, and the economics of moving mandates.',
    Icon: HandCoins,
  },
]

export default function NegotiationLeverageSection() {
  return (
    <section className="border-t border-hairline bg-white py-12 md:py-16">
      <div className="container-x">
        <div className="grid gap-6 md:gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-28">
            <p className="eyebrow">Compensation leverage</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Position the mandate. Then negotiate the full value.</h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
              Executive compensation leverage begins with a clear economic case: the scale of the mandate, the scarcity of the capability, and the value the leader is expected to create.
            </p>
            <div className="mt-8 rounded-xl border border-emerald-verify/25 bg-emerald-verify/[0.045] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-verify">Negotiation principle</p>
              <p className="mt-3 font-serif text-xl leading-snug">
                Protect total value without reducing the authority, clarity, or strategic alignment of the appointment.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
            {COMPONENTS.map(({ title, label, detail, Icon }, index) => (
              <Reveal key={title} delay={index * 0.08} className="h-full">
                <article className="h-full bg-white p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-ink p-3 text-white"><Icon size={20} /></span>
                    <span className="font-serif text-3xl text-charcoal/15">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-emerald-verify">{label}</p>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
