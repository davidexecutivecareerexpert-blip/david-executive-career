import PageShell from '../components/PageShell'
import Process from '../components/Process'
import CareerCapsule from '../components/CareerCapsule'
import DeliverablesBlueprint from '../components/DeliverablesBlueprint'
import ArticlesPreview from '../components/ArticlesPreview'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import FAQ from '../components/FAQ'

export default function ServicesPage() {
  return (
    <PageShell>
      <div className="pt-28">
        <section className="container-x pb-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
            Advisory &amp; Methodology
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Bespoke Career Architecture for Senior Leaders
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 md:text-lg">
            Every engagement is custom-scoped by private consultation to match your leadership tier, target market, and compensation goals.
          </p>
          <div className="mt-8">
            <ConfidentialityBadge />
          </div>
        </section>

        <CareerCapsule />
        <DeliverablesBlueprint />
        <Process />
        <ArticlesPreview
          eyebrow="Executive insights & published briefings"
          title="Read the strategic intelligence behind every advisory engagement."
        />
        <FAQ />
      </div>
    </PageShell>
  )
}
