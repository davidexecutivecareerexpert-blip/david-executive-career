import { Building2, Cpu, Zap, HeartPulse, Globe2, Briefcase } from 'lucide-react'
import { AuraStaggerGroup, AuraStaggerItem } from './AuraReveal'

const SECTORS = [
  {
    icon: Building2,
    title: 'FinTech, Banking & Capital Markets',
    desc: 'CFOs, Risk Directors, and Payments VPs across global financial hubs.',
  },
  {
    icon: Cpu,
    title: 'Enterprise SaaS & Deep Tech',
    desc: 'Product, Engineering, and Revenue leaders scaling Series B through IPO.',
  },
  {
    icon: Zap,
    title: 'Energy, Oil & Gas & Infrastructure',
    desc: 'Operations Directors, Project Executives, and Sustainability leaders.',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare & Life Sciences',
    desc: 'Clinical Operations, Pharma Strategy, and HealthTech executives.',
  },
  {
    icon: Globe2,
    title: 'Global Development & NGOs',
    desc: 'Country Directors, Policy Advisors, and multilateral program leaders.',
  },
  {
    icon: Briefcase,
    title: 'Management Consulting & Private Equity',
    desc: 'Partners, Operating Advisors, and Portfolio Transformation executives.',
  },
]

export default function IndustriesGrid() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
            Global Sector Authority
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Executive Positioning Across High-Stakes Industries
          </h2>
          <p className="mt-3 text-base text-charcoal/70">
            Tailored to retained search firm standards across North America, UK &amp; Europe, Continental Europe, the Middle East, and Asia-Pacific.
          </p>
        </div>

        <AuraStaggerGroup className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline md:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((s) => {
            const Icon = s.icon
            return (
              <AuraStaggerItem
                key={s.title}
                className="group bg-white p-8 transition-colors hover:bg-alabaster/90"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-alabaster text-ink transition-colors group-hover:border-ink">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{s.desc}</p>
              </AuraStaggerItem>
            )
          })}
        </AuraStaggerGroup>
      </div>
    </section>
  )
}
