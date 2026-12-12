import { ArrowRight, BriefcaseBusiness, Globe2, Library, ScanSearch } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AuraReveal, AuraStaggerGroup, AuraStaggerItem } from '../AuraReveal'

const DESTINATIONS = [
  {
    title: 'Case Transformations',
    route: '/transformations',
    description: 'Inspect anonymized before-and-after executive dossiers across finance, operations, and technology.',
    Icon: ScanSearch,
  },
  {
    title: 'Advisory & Process',
    route: '/services',
    description: 'See our five-stage positioning methodology and rolling advisory framework.',
    Icon: BriefcaseBusiness,
  },
  {
    title: 'Articles & Briefings',
    route: '/articles',
    description: 'Read practical essays on retained search screening, board bios, and leadership transitions.',
    Icon: Library,
  },
  {
    title: 'Market Intelligence',
    route: '/insights',
    description: 'Review global executive hiring benchmarks and tactical search playbooks.',
    Icon: Globe2,
  },
] as const

export default function HomePageNavigator() {
  return (
    <section className="border-t border-hairline bg-white py-12 md:py-16">
      <div className="container-x">
        <AuraReveal beat={3} variant="glide-left" className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">Explore the practice</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">A clearer route through executive career strategy.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-charcoal/65">
            Choose the part of the practice you need. Each destination goes deeper without repeating the same story.
          </p>
        </AuraReveal>

        <AuraStaggerGroup className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map(({ title, route, description, Icon }) => (
            <AuraStaggerItem key={route}>
              <Link
                to={route}
                className="group relative z-20 flex min-h-[290px] cursor-pointer pointer-events-auto flex-col rounded-2xl border border-hairline bg-alabaster p-7 transition hover:-translate-y-1 hover:border-ink hover:bg-white"
              >
                <span className="rounded-xl border border-hairline bg-white p-3 text-emerald-verify group-hover:border-emerald-verify/30">
                  <Icon size={20} />
                </span>
                <h3 className="mt-8 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/65">{description}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-semibold uppercase tracking-[0.14em]">
                  Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>
      </div>
    </section>
  )
}
