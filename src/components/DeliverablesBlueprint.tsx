import { FileSignature, Landmark, MessageSquareText, Search, UserRoundCheck } from 'lucide-react'
import Reveal from './Reveal'
import { AuraCard, AuraStaggerGroup, AuraStaggerItem } from './AuraReveal'

const DELIVERABLES = [
  {
    number: '01',
    title: 'Discovery Brief',
    description: 'A structured assessment of mandate fit, leadership scope, target markets, and the commercial narrative that differentiates your candidacy.',
    Icon: Search,
  },
  {
    number: '02',
    title: 'Board-Ready Resume',
    description: 'A polished executive dossier built around P&L ownership, enterprise outcomes, governance, and retained-search terminology.',
    Icon: FileSignature,
  },
  {
    number: '03',
    title: 'LinkedIn Overhaul',
    description: 'A search-optimized executive profile that aligns your headline, narrative, proof points, and market visibility.',
    Icon: UserRoundCheck,
  },
  {
    number: '04',
    title: 'Executive Pitch Letter',
    description: 'A concise, high-authority letter that connects your leadership proposition to the priorities of a specific board or hiring committee.',
    Icon: MessageSquareText,
  },
  {
    number: '05',
    title: 'Offer Negotiation Playbook',
    description: 'A practical framework for evaluating and negotiating base, bonus, equity, sign-on, and the full economics of the mandate.',
    Icon: Landmark,
  },
]

export default function DeliverablesBlueprint() {
  return (
    <section className="border-t border-hairline bg-obsidian py-12 text-white md:py-16">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-white/55">Executive advisory blueprint</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Five connected deliverables. One coherent leadership proposition.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
            Each document is designed to reinforce the next, so your positioning remains consistent from search visibility through offer close.
          </p>
        </Reveal>

        <AuraStaggerGroup className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 md:mt-10 md:grid-cols-2 lg:grid-cols-5">
          {DELIVERABLES.map(({ number, title, description, Icon }) => (
            <AuraStaggerItem key={title} className="h-full">
              <AuraCard className="flex h-full min-h-[330px] flex-col rounded-xl bg-obsidian p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-white/20">{number}</span>
                  <span className="rounded-xl border border-white/10 p-2.5 text-emerald-verify"><Icon size={19} /></span>
                </div>
                <h3 className="mt-10 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">{description}</p>
                <div className="mt-auto pt-8">
                  <span className="block h-px w-10 bg-emerald-verify" />
                </div>
              </AuraCard>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>
      </div>
    </section>
  )
}
