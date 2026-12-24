import { ArrowRight, BadgeCheck } from 'lucide-react'
import Reveal from './Reveal'
import { useContent } from '../lib/useContent'
import { DEFAULT_TESTIMONIALS } from '../data/defaults'

// Testimonials come from the Admin dashboard (defaults in src/data/defaults.ts).
const SHOW_SAMPLE_NOTICE = false

export default function Wins({ limit }: { limit?: number }) {
  const wins = useContent('testimonials')
  // The built-in testimonials are placeholders. Show this section only once real ones are added in Admin.
  const onlyPlaceholders = wins.every((w) => DEFAULT_TESTIMONIALS.some((d) => d.id === w.id && d.quote === w.quote))
  if (wins.length === 0 || onlyPlaceholders) return null
  const visibleWins = limit ? wins.slice(0, limit) : wins
  return (
    <section id="wins" className="border-t border-hairline bg-alabaster py-12 md:py-16">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">NDA-protected client wins</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Leaders who moved up, and where they landed.</h2>
        </Reveal>

        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 md:gap-8">
          {visibleWins.map((w, i) => (
            <Reveal key={w.id} delay={(i % 2) * 0.1}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-white p-8">
                <blockquote className="font-serif text-xl leading-snug">&ldquo;{w.quote}&rdquo;</blockquote>
                <figcaption className="mt-8">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {w.name}
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-verify/10 px-2 py-0.5 text-[10px] font-bold text-emerald-verify">
                      <BadgeCheck size={11} /> NDA-protected role
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-charcoal/75">
                    <span className="rounded-full border border-hairline px-3 py-1">{w.from}</span>
                    <ArrowRight size={14} />
                    <span className="rounded-full bg-ink px-3 py-1 text-white">{w.to}</span>
                  </div>
                  <p className="mt-2 text-xs text-charcoal/55">{w.company}</p>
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
