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

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Ticker />
      <Metrics />
      <ExecutiveEdgeSection />
      <BeforeAfterViewer />
      <SearchIntelligenceSection />
      <ExecutiveSuiteShowcase />
      <ReadinessDiagnostic />
      <Process />
      <CareerCapsule />
      <GlobalTrajectoryMap />
      <IndustriesGrid />
      <Wins />
      <NegotiationLeverageSection />
      <ArticlesPreview />
      <FAQ />
      <section className="container-x pb-20">
        <ConfidentialityBadge />
      </section>
    </PageShell>
  )
}
