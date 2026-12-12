import PageShell from '../components/PageShell'
import ExecutiveOrbitDial from '../components/ExecutiveOrbitDial'
import CareerCapsule from '../components/CareerCapsule'
import DeliverablesBlueprint from '../components/DeliverablesBlueprint'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import FAQ from '../components/FAQ'
import { AuraCard, AuraReveal } from '../components/AuraReveal'
import SeoHead from '../components/SeoHead'
import ChallengesAndSolutions from '../components/ChallengesAndSolutions'
import Wins from '../components/Wins'

export default function ServicesPage() {
  return (
    <PageShell>
      <SeoHead title="Executive Advisory & Process | David Executive Career" description="Bespoke executive career architecture, positioning, and advisory methodology." path="/services" />
      <div className="pt-24 pb-12 md:pt-28 md:pb-16">
        <AuraReveal beat={1} variant="glide-left">
        <section className="container-x">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
            Advisory &amp; Methodology
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Bespoke Career Architecture for Senior Leaders
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 md:text-lg">
            Every engagement is custom-scoped by private consultation to match your leadership tier, target market, and compensation goals.
          </p>
          <AuraCard className="mt-8 rounded-2xl">
            <ConfidentialityBadge />
          </AuraCard>
        </section>
        </AuraReveal>

        <AuraReveal beat={2} variant="glide-right"><CareerCapsule /></AuraReveal>
        <AuraReveal beat={3} variant="glide-left"><DeliverablesBlueprint /></AuraReveal>
        <AuraReveal beat={0} variant="glide-right"><ChallengesAndSolutions /></AuraReveal>
        <AuraReveal beat={0} variant="glide-right"><ExecutiveOrbitDial /></AuraReveal>
        <AuraReveal beat={1} variant="glide-left"><Wins /></AuraReveal>
        <AuraReveal beat={1} variant="glide-left"><FAQ /></AuraReveal>
      </div>
    </PageShell>
  )
}
