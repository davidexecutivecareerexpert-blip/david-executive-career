import PageShell from '../components/PageShell'
import BeforeAfterViewer from '../components/BeforeAfterViewer'
import ResumeDiffSlider from '../components/ResumeDiffSlider'
import ConfidentialDossiers from '../components/ConfidentialDossiers'
import ReadinessDiagnostic from '../components/ReadinessDiagnostic'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import { AuraCard, AuraReveal } from '../components/AuraReveal'
import SeoHead from '../components/SeoHead'
import DossierLeadMagnet from '../components/DossierLeadMagnet'
import { SiteBuilderCTA, SiteBuilderPageBlocks } from '../components/SiteBuilderRuntime'
import { useSiteBuilderPage, type SiteBuilderConfig, type SiteBuilderPageConfig } from '../lib/siteBuilder'

function TransformationsContent({ config, page }: { config: SiteBuilderConfig; page: SiteBuilderPageConfig }) {
  const intro = page.sections.intro
  const closing = page.sections['closing-cta']
  const blocks = [
    {
      id: 'intro',
      content: (
        <AuraReveal beat={1} variant="glide-left">
          <section className="container-x">
            <ConfidentialityBadge compact />
            {intro.eyebrow && <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">{intro.eyebrow}</p>}
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              {intro.heading}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 md:text-lg">
              {intro.body}
            </p>
          </section>
        </AuraReveal>
      ),
    },
    { id: 'before-after', content: <AuraReveal beat={2} variant="glide-right"><BeforeAfterViewer /></AuraReveal> },
    { id: 'resume-diff', content: <ResumeDiffSlider /> },
    { id: 'confidential-dossiers', content: <ConfidentialDossiers /> },
    { id: 'readiness-diagnostic', content: <AuraReveal beat={3} variant="glide-left"><ReadinessDiagnostic /></AuraReveal> },
    {
      id: 'dossier-lead-magnet',
      content: <AuraReveal beat={0} variant="glide-right"><section className="container-x"><DossierLeadMagnet /></section></AuraReveal>,
    },
    {
      id: 'closing-cta',
      ctaInline: true,
      content: (
        <AuraReveal beat={0} variant="glide-right">
          <section className="container-x">
            <AuraCard className="rounded-3xl bg-white p-8 text-center md:p-12">
              <h2 className="font-serif text-2xl font-semibold text-ink md:text-3xl">{closing.heading}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/70 md:text-base">{closing.body}</p>
              <SiteBuilderCTA page="transformations" section={closing} className="mt-6 flex justify-center" />
            </AuraCard>
          </section>
        </AuraReveal>
      ),
    },
  ]

  return (
    <div className="pt-24 pb-12 md:pt-28 md:pb-16">
      <SiteBuilderPageBlocks page="transformations" config={config} blocks={blocks} />
    </div>
  )
}

export default function TransformationsPage() {
  const { config, page } = useSiteBuilderPage('transformations')
  return (
    <PageShell>
      <SeoHead title="Executive Resume Transformations | David Executive Career" description="Inspect board-ready executive resume transformations and request a private career audit." path="/transformations" />
      <TransformationsContent config={config} page={page} />
    </PageShell>
  )
}
