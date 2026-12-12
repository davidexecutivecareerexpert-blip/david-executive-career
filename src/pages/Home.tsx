import PageShell from '../components/PageShell'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Metrics from '../components/Metrics'
import ExecutiveEdgeSection from '../components/ExecutiveEdgeSection'
import BeforeAfterViewer from '../components/BeforeAfterViewer'
import SearchIntelligenceSection from '../components/SearchIntelligenceSection'
import ExecutiveSuiteShowcase from '../components/ExecutiveSuiteShowcase'
import ReadinessDiagnostic from '../components/ReadinessDiagnostic'
import Process from '../components/Process'
import CareerCapsule from '../components/CareerCapsule'
import GlobalTrajectoryMap from '../components/GlobalTrajectoryMap'
import IndustriesGrid from '../components/IndustriesGrid'
import Wins from '../components/Wins'
import NegotiationLeverageSection from '../components/NegotiationLeverageSection'
import FAQ from '../components/FAQ'
import ArticlesPreview from '../components/ArticlesPreview'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import { AuraReveal } from '../components/AuraReveal'

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Ticker />
      <AuraReveal><Metrics /></AuraReveal>
      <AuraReveal><ExecutiveEdgeSection /></AuraReveal>
      <AuraReveal><BeforeAfterViewer /></AuraReveal>
      <AuraReveal><SearchIntelligenceSection /></AuraReveal>
      <AuraReveal><ExecutiveSuiteShowcase /></AuraReveal>
      <AuraReveal><ReadinessDiagnostic /></AuraReveal>
      <AuraReveal><Process /></AuraReveal>
      <CareerCapsule />
      <AuraReveal><GlobalTrajectoryMap /></AuraReveal>
      <IndustriesGrid />
      <AuraReveal><Wins /></AuraReveal>
      <NegotiationLeverageSection />
      <AuraReveal><ArticlesPreview /></AuraReveal>
      <AuraReveal><FAQ /></AuraReveal>
      <section className="container-x pb-20">
        <ConfidentialityBadge />
      </section>
    </PageShell>
  )
}
