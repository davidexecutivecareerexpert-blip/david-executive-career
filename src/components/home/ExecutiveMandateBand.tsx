import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AuraCard, AuraReveal } from '../AuraReveal'

export default function ExecutiveMandateBand() {
  return (
    <section className="border-t border-hairline bg-white py-12 md:py-16">
      <div className="container-x">
        <AuraReveal beat={1} variant="glide-left">
          <AuraCard className="grid overflow-hidden rounded-3xl bg-obsidian text-white lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-8 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Executive mandate thesis</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-5xl">
                When Track Record Alone Is Not Enough at the Top
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65">
                Senior leaders are rarely overlooked because their experience is weak. They lose ground when the market cannot quickly see their scope, decision authority, commercial impact, and readiness for the next mandate. Retained search partners need a clear account of why the leader fits before they invest time in the conversation.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55">
                Deliberate positioning turns a strong record into a precise leadership proposition. It gives every resume, profile, and conversation the same evidence-led story.
              </p>
            </div>
            <div className="flex flex-col justify-between border-t border-white/10 bg-white/[0.035] p-8 sm:p-10 lg:border-l lg:border-t-0">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Founder note</p>
                <blockquote className="mt-5 font-serif text-2xl leading-snug text-white/90">
                  “The strongest candidates do not simply list where they have been. They make it clear where they can lead next.”
                </blockquote>
                <p className="mt-6 text-sm font-semibold">David Eniola</p>
                <p className="mt-1 text-xs text-white/45">Principal Executive Career Strategist · Global Remote Advisory</p>
              </div>
              <Link to="/about" className="btn-primary mt-8 bg-white !text-ink hover:bg-white/90">
                Meet David Eniola <ArrowRight size={15} />
              </Link>
            </div>
          </AuraCard>
        </AuraReveal>
      </div>
    </section>
  )
}
