import Reveal from './Reveal'
import { useContent } from '../lib/useContent'
import { AuraStaggerGroup, AuraStaggerItem } from './AuraReveal'

export default function Metrics() {
  const metrics = useContent('metrics')
  return (
    <section className="bg-alabaster py-12 md:py-16">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">PROFESSIONAL REACH &amp; CAREER IMPACT</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Professional reach built around deliberate career positioning.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/80">
            A focused advisory standard for professionals seeking clearer market positioning,
            stronger opportunity access, and thoughtful career progression.
          </p>
        </Reveal>

        <AuraStaggerGroup className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline md:mt-10 md:grid-cols-2 lg:grid-cols-5">
          {metrics.map((m, i) => (
            <AuraStaggerItem key={m.id} className="h-full">
              <div className={`flex h-full min-h-[250px] flex-col justify-between p-7 sm:p-8 ${i === 4 ? 'bg-obsidian text-white' : 'bg-white'}`}>
                <span className={`font-serif text-2xl font-semibold leading-tight ${i === 4 ? 'text-white' : 'text-ink'}`}>
                  {m.prefix}{m.value}{m.suffix}
                </span>
                <p className={`mt-8 text-sm leading-relaxed ${i === 4 ? 'text-white/70' : 'text-charcoal/70'}`}>
                  {m.label}
                </p>
              </div>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>
        <p className="mt-4 text-xs italic text-charcoal/50">
          Note: These are brand positioning statements, not independently verified performance statistics.
        </p>
      </div>
    </section>
  )
}
