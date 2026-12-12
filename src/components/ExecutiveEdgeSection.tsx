import { BadgeDollarSign, Compass, Landmark, Network } from 'lucide-react'
import Reveal from './Reveal'
import { handleArticleImageError } from '../lib/articlesStore'
import { AuraCard, AuraStaggerGroup, AuraStaggerItem } from './AuraReveal'

const PILLARS = [
  {
    title: 'Commercial & P&L Framing',
    standard: 'Managed a budget and delivered operational improvements.',
    dossier: 'Owned a $86M P&L, redirected capital across three business units, and expanded operating margin by 410 bps.',
    Icon: BadgeDollarSign,
  },
  {
    title: 'Executive Search Taxonomy',
    standard: 'Experienced leader with strong communication skills.',
    dossier: 'Enterprise transformation leader | Global P&L owner | Digital operating model | M&A integration | Board interface.',
    Icon: Network,
  },
  {
    title: 'Strategic Narrative Arc',
    standard: 'A chronological account of roles, responsibilities, and promotions.',
    dossier: 'A coherent trajectory from functional authority to enterprise stewardship, with each mandate building scale, complexity, and influence.',
    Icon: Compass,
  },
  {
    title: 'Compensation Positioning',
    standard: 'Lists a title and salary history without market context.',
    dossier: 'Positions scope, leverage, and impact against current executive market bands, without exposing confidential compensation data.',
    Icon: Landmark,
  },
]

export default function ExecutiveEdgeSection() {
  return (
    <section className="border-t border-hairline bg-white py-12 md:py-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">The executive edge</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Standard management résumé <span className="text-charcoal/35">vs.</span> Boardroom executive dossier
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
            The difference is not decoration. It is architecture: every section is engineered to communicate authority, scope, and board-level relevance.
          </p>
        </Reveal>

        <Reveal className="mt-8 md:mt-10">
          <AuraCard className="grid overflow-hidden rounded-2xl bg-obsidian text-white lg:grid-cols-[0.72fr_1.28fr]">
            <div className="relative min-h-[240px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85"
                alt="Executive stationery and advisory dossier"
                onError={handleArticleImageError}
                className="absolute inset-0 h-full w-full object-cover grayscale-[35%] sepia-[18%] transition duration-700 hover:grayscale-0 hover:sepia-0"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-obsidian/80" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">The advisory standard</p>
              <p className="mt-4 max-w-2xl font-serif text-2xl leading-snug sm:text-3xl">
                Executive positioning is built from evidence, architecture, and a clear account of authority, not decoration.
              </p>
            </div>
          </AuraCard>
        </Reveal>

        <AuraStaggerGroup className="mt-8 overflow-hidden rounded-2xl border border-hairline bg-hairline shadow-[0_30px_80px_-50px_rgba(10,10,10,0.45)]">
          <div className="grid bg-ink text-white md:grid-cols-[0.28fr_0.36fr_0.36fr]">
            <div className="p-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">Architecture pillar</div>
            <div className="border-t border-white/10 p-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55 md:border-l md:border-t-0">
              Standard management résumé
            </div>
            <div className="border-t border-white/10 p-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify md:border-l md:border-t-0">
              Boardroom executive dossier
            </div>
          </div>

          {PILLARS.map(({ title, standard, dossier, Icon }) => (
            <AuraStaggerItem key={title}>
              <div className="grid bg-white md:grid-cols-[0.28fr_0.36fr_0.36fr]">
                <div className="flex items-start gap-3 p-6 md:p-7">
                  <span className="rounded-lg border border-hairline p-2 text-charcoal/70"><Icon size={18} /></span>
                  <h3 className="pt-1 text-sm font-semibold leading-snug">{title}</h3>
                </div>
                <div className="border-t border-hairline p-6 text-sm leading-relaxed text-charcoal/60 md:border-l md:border-t-0 md:p-7">
                  {standard}
                </div>
                <div className="border-t border-hairline bg-emerald-verify/[0.045] p-6 text-sm font-medium leading-relaxed text-ink md:border-l md:border-t-0 md:p-7">
                  {dossier}
                </div>
              </div>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>
      </div>
    </section>
  )
}
