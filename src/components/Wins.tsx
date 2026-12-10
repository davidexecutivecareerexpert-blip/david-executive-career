import { ArrowRight, BadgeCheck } from 'lucide-react'
import Reveal from './Reveal'

// PLACEHOLDER CONTENT: these are sample testimonials with fictional people.
// Replace with real, permissioned client wins before launch, then set SHOW_SAMPLE_NOTICE to false.
const SHOW_SAMPLE_NOTICE = true

const wins = [
  { quote: 'Within three weeks of the new resume I had four director-level interviews. The positioning was the difference.', name: 'Sample Client A', from: 'Senior Manager, Retail', to: 'Director, Strategy', co: 'Global consultancy' },
  { quote: 'I stopped getting auto-rejections. Every bullet now has a number and a reason a board would care.', name: 'Sample Client B', from: 'Director, Operations', to: 'VP, Supply Chain', co: 'Fortune 500 manufacturer' },
  { quote: 'The interview strategy session changed how I negotiated. I closed my offer well above my initial ask.', name: 'Sample Client C', from: 'VP, Finance', to: 'CFO', co: 'Listed technology company' },
  { quote: 'My resume, LinkedIn and bio finally told one consistent story. Recruiters started reaching out to me.', name: 'Sample Client D', from: 'Head of Product', to: 'Chief Product Officer', co: 'Scale-up, Series D' },
]

export default function Wins() {
  return (
    <section id="wins" className="border-t border-hairline bg-alabaster py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Verified client wins</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Leaders who moved up, and where they landed.</h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {wins.map((w, i) => (
            <Reveal key={w.name} delay={(i % 2) * 0.1}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-white p-8">
                <blockquote className="font-serif text-xl leading-snug">&ldquo;{w.quote}&rdquo;</blockquote>
                <figcaption className="mt-8">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {w.name}
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-verify/10 px-2 py-0.5 text-[10px] font-bold text-emerald-verify">
                      <BadgeCheck size={11} /> Verified role
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-charcoal/75">
                    <span className="rounded-full border border-hairline px-3 py-1">{w.from}</span>
                    <ArrowRight size={14} />
                    <span className="rounded-full bg-ink px-3 py-1 text-white">{w.to}</span>
                  </div>
                  <p className="mt-2 text-xs text-charcoal/55">{w.co}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        {SHOW_SAMPLE_NOTICE && (
          <p className="mt-4 text-xs text-charcoal/45">Sample testimonials shown for layout. Replace with real client stories before launch.</p>
        )}
      </div>
    </section>
  )
}
