import PageShell from '../components/PageShell'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Metrics from '../components/Metrics'
import ExecutiveEdgeSection from '../components/ExecutiveEdgeSection'
import BeforeAfterViewer from '../components/BeforeAfterViewer'
import SearchIntelligenceSection from '../components/SearchIntelligenceSection'
import ExecutiveSuiteShowcase from '../components/ExecutiveSuiteShowcase'
import ReadinessDiagnostic from '../components/ReadinessDiagnostic'
import ExecutiveOrbitDial from '../components/ExecutiveOrbitDial'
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
      <AuraReveal beat={1} variant="glide-left"><Ticker /></AuraReveal>
      <AuraReveal beat={2} variant="glide-right"><Metrics /></AuraReveal>
      <AuraReveal beat={3} variant="glide-left"><ExecutiveEdgeSection /></AuraReveal>
      <AuraReveal beat={0} variant="glide-right"><BeforeAfterViewer /></AuraReveal>
      <AuraReveal beat={1} variant="glide-left"><SearchIntelligenceSection /></AuraReveal>
      <AuraReveal beat={2} variant="glide-right"><ExecutiveSuiteShowcase /></AuraReveal>
      <AuraReveal beat={3} variant="glide-left"><ReadinessDiagnostic /></AuraReveal>
      <AuraReveal beat={0} variant="glide-right"><ExecutiveOrbitDial /></AuraReveal>
      <AuraReveal beat={1} variant="glide-left"><CareerCapsule /></AuraReveal>
      <AuraReveal beat={2} variant="glide-right"><GlobalTrajectoryMap /></AuraReveal>
      <AuraReveal beat={3} variant="glide-left"><IndustriesGrid /></AuraReveal>
      <AuraReveal beat={0} variant="glide-right"><Wins /></AuraReveal>
      <AuraReveal beat={1} variant="glide-left"><NegotiationLeverageSection /></AuraReveal>
      <AuraReveal beat={2} variant="glide-right"><ArticlesPreview /></AuraReveal>
      <AuraReveal beat={3} variant="glide-left"><FAQ /></AuraReveal>
      <AuraReveal beat={0} variant="glide-right">
        <section className="container-x pb-20">
          <ConfidentialityBadge />
        </section>
      </AuraReveal>
    </PageShell>
  )
}
