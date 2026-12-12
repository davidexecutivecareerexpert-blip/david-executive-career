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
import { SiteBuilderCTA, SiteBuilderPageBlocks } from '../components/SiteBuilderRuntime'
import { useSiteBuilderPage } from '../lib/siteBuilder'

export default function ServicesPage() {
  const { config, page } = useSiteBuilderPage('services')
  const intro = page.sections.intro
  const blocks = [
    {
      id: 'intro',
      ctaInline: true,
      content: (
        <div className="pt-24 pb-12 md:pt-28 md:pb-16">
          <AuraReveal beat={1} variant="glide-left">
            <section className="container-x">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                {intro.eyebrow}
              </span>
              <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
                {intro.heading}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 md:text-lg">
                {intro.body}
              </p>
              <SiteBuilderCTA page="services" section={intro} className="mt-6" />
              <AuraCard className="mt-8 rounded-2xl">
                <ConfidentialityBadge />
              </AuraCard>
            </section>
          </AuraReveal>
        </div>
      ),
    },
    { id: 'career-capsule', content: <AuraReveal beat={2} variant="glide-right"><CareerCapsule /></AuraReveal> },
    { id: 'deliverables', content: <AuraReveal beat={3} variant="glide-left"><DeliverablesBlueprint /></AuraReveal> },
    { id: 'challenges', content: <AuraReveal beat={0} variant="glide-right"><ChallengesAndSolutions /></AuraReveal> },
    { id: 'orbit-dial', content: <AuraReveal beat={0} variant="glide-right"><ExecutiveOrbitDial /></AuraReveal> },
    { id: 'wins', content: <AuraReveal beat={1} variant="glide-left"><Wins /></AuraReveal> },
    { id: 'faq', content: <AuraReveal beat={1} variant="glide-left"><FAQ /></AuraReveal> },
  ]

  return (
    <PageShell>
      <SeoHead title="Executive Advisory & Process | David Executive Career" description="Bespoke executive career architecture, positioning, and advisory methodology." path="/services" />
      <SiteBuilderPageBlocks page="services" config={config} blocks={blocks} />
    </PageShell>
  )
}
