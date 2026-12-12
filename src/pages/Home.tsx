import PageShell from '../components/PageShell'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Metrics from '../components/Metrics'
import Wins from '../components/Wins'
import FAQ from '../components/FAQ'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import { AuraReveal } from '../components/AuraReveal'
import SeoHead from '../components/SeoHead'
import ExecutiveMandateBand from '../components/home/ExecutiveMandateBand'
import HomeAccelerationMatrix from '../components/home/HomeAccelerationMatrix'
import HomePageNavigator from '../components/home/HomePageNavigator'
import HomeConciergeBanner from '../components/home/HomeConciergeBanner'
import { SiteBuilderPageBlocks } from '../components/SiteBuilderRuntime'
import { useSiteBuilderPage } from '../lib/siteBuilder'

export default function Home() {
  const { config, page } = useSiteBuilderPage('home')
  const blocks = [
    { id: 'hero', ctaInline: true, content: <Hero config={page.sections.hero} showResumeDeck={page.sections.hero.showInteractive !== false} /> },
    { id: 'ticker', content: <AuraReveal beat={1} variant="glide-left"><Ticker /></AuraReveal> },
    { id: 'metrics', content: <AuraReveal beat={2} variant="glide-right"><Metrics /></AuraReveal> },
    { id: 'mandate-band', content: <AuraReveal beat={3} variant="glide-left"><ExecutiveMandateBand /></AuraReveal> },
    { id: 'acceleration-matrix', content: <AuraReveal beat={0} variant="glide-right"><HomeAccelerationMatrix /></AuraReveal> },
    { id: 'navigator', content: <AuraReveal beat={1} variant="glide-left"><HomePageNavigator /></AuraReveal> },
    { id: 'wins', content: <AuraReveal beat={2} variant="glide-right"><Wins limit={3} /></AuraReveal> },
    { id: 'faq', content: <AuraReveal beat={3} variant="glide-left"><FAQ limit={4} /></AuraReveal> },
    { id: 'concierge', ctaInline: true, content: <AuraReveal beat={0} variant="glide-right"><HomeConciergeBanner config={page.sections.concierge} /></AuraReveal> },
    {
      id: 'case-highlights',
      content: (
        <AuraReveal beat={1} variant="glide-left">
          <section className="container-x py-12 md:py-16">
            <div className="rounded-3xl border border-hairline bg-white p-8 md:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                {page.sections['case-highlights']?.eyebrow || 'Proven career transformation'}
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                {page.sections['case-highlights']?.heading || 'Documented executive impact across global markets.'}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75">
                {page.sections['case-highlights']?.body || 'Rigorous evidence engineered for board-level evaluation and executive search committees.'}
              </p>
            </div>
          </section>
        </AuraReveal>
      ),
    },
    {
      id: 'confidentiality',
      content: (
        <AuraReveal beat={0} variant="glide-right">
          <section className="container-x pb-12 md:pb-16"><ConfidentialityBadge /></section>
        </AuraReveal>
      ),
    },
  ]

  return (
    <PageShell>
      <SeoHead title="David Executive Career | Executive Resume & Career Advisory" description="Executive resume architecture, boardroom positioning, and confidential career advisory for senior leaders." path="/" />
      <SiteBuilderPageBlocks page="home" config={config} blocks={blocks} />
    </PageShell>
  )
}
