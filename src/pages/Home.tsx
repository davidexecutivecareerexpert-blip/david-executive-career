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

export default function Home() {
  return (
    <PageShell>
      <SeoHead title="David Executive Career | Executive Resume & Career Advisory" description="Executive resume architecture, boardroom positioning, and confidential career advisory for senior leaders." path="/" />
      <Hero />
      <AuraReveal beat={1} variant="glide-left"><Ticker /></AuraReveal>
      <AuraReveal beat={2} variant="glide-right"><Metrics /></AuraReveal>
      <AuraReveal beat={3} variant="glide-left"><ExecutiveMandateBand /></AuraReveal>
      <AuraReveal beat={0} variant="glide-right"><HomeAccelerationMatrix /></AuraReveal>
      <AuraReveal beat={1} variant="glide-left"><HomePageNavigator /></AuraReveal>
      <AuraReveal beat={2} variant="glide-right"><Wins limit={3} /></AuraReveal>
      <AuraReveal beat={3} variant="glide-left"><FAQ limit={4} /></AuraReveal>
      <AuraReveal beat={0} variant="glide-right"><HomeConciergeBanner /></AuraReveal>
      <AuraReveal beat={0} variant="glide-right">
        <section className="container-x pb-12 md:pb-16">
          <ConfidentialityBadge />
        </section>
      </AuraReveal>
    </PageShell>
  )
}
