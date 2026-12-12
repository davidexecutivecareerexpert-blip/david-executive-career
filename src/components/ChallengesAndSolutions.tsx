import { ArrowRight, BadgeDollarSign, Layers3, Search, ShieldCheck } from 'lucide-react'
import { useBooking } from '../BookingContext'
import { AuraCard, AuraReveal, AuraStaggerGroup, AuraStaggerItem } from './AuraReveal'

const CHALLENGES = [
  {
    number: '01',
    problem: 'Invisible to Retained Search Partners',
    problemDetail:
      'ATS and headhunter taxonomy filters miss senior leaders whose resumes read like daily job descriptions.',
    solution: 'Search-Calibrated Executive Positioning',
    solutionDetail:
      'Restructure the narrative around P&L ownership, EBITDA impact, and board-level search taxonomy.',
    Icon: Search,
  },
  {
    number: '02',
    problem: 'Operational Voice Instead of C-Suite Authority',
    problemDetail:
      'Accomplishments list tasks managed rather than enterprise transformation and capital allocation.',
    solution: 'Boardroom Narrative Architecture',
    solutionDetail:
      'Elevate every career milestone into a commercial thesis, scale metrics, and governance leadership.',
    Icon: ShieldCheck,
  },
  {
    number: '03',
    problem: 'Fragmented Digital & Executive Footprint',
    problemDetail:
      'Your resume, LinkedIn profile, and executive pitch tell conflicting stories during partner due diligence.',
    solution: '360° Unified Executive Dossier',
    solutionDetail:
      'Synchronize your resume, LinkedIn authority profile, and boardroom pitch letter around one proposition.',
    Icon: Layers3,
  },
  {
    number: '04',
    problem: 'Under-Positioned Compensation & Equity Leverage',
    problemDetail:
      'Entering final-round interviews without clear market-value framing can cost 15–30% in total package value.',
    solution: 'Executive Offer & Negotiation Playbook',
    solutionDetail:
      'Anchor your compensation thesis around measurable enterprise ROI before numbers are tabled.',
    Icon: BadgeDollarSign,
  },
] as const

export default function ChallengesAndSolutions() {
  const { openBooking } = useBooking()

  return (
    <section className="border-t border-hairline bg-alabaster py-24 sm:py-32">
      <div className="container-x">
        <AuraReveal beat={1} variant="glide-left" className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">Executive diagnostic</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Why Qualified Executives Stall—And How We Resolve It
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
            The gap is rarely capability. It is how the market reads your scope, authority, evidence, and economic leverage.
          </p>
        </AuraReveal>

        <AuraStaggerGroup className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline lg:grid-cols-2">
          {CHALLENGES.map(({ number, problem, problemDetail, solution, solutionDetail, Icon }) => (
            <AuraStaggerItem key={number}>
              <AuraCard className="flex h-full min-h-[390px] flex-col bg-white p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-charcoal/20">{number}</span>
                  <span className="rounded-xl border border-hairline bg-alabaster p-3 text-emerald-verify">
                    <Icon size={20} />
                  </span>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-red-600/70">Executive bottleneck</p>
                    <h3 className="mt-3 text-xl font-semibold leading-snug">{problem}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{problemDetail}</p>
                  </div>
                  <div className="border-t border-hairline pt-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Strategic resolution</p>
                    <h3 className="mt-3 text-xl font-semibold leading-snug">{solution}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{solutionDetail}</p>
                  </div>
                </div>

                <div className="mt-auto pt-8">
                  <span className="block h-px w-12 bg-emerald-verify" />
                </div>
              </AuraCard>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>

        <AuraReveal beat={2} variant="glide-right" className="mt-10 text-center">
          <button
            type="button"
            onClick={() => openBooking('Executive Career Audit')}
            className="btn-primary relative z-20 pointer-events-auto cursor-pointer"
          >
            Request an Executive Career Audit <ArrowRight size={15} />
          </button>
        </AuraReveal>
      </div>
    </section>
  )
}
