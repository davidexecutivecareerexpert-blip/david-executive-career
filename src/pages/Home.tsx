import PageShell from '../components/PageShell'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Metrics from '../components/Metrics'
import BeforeAfterViewer from '../components/BeforeAfterViewer'
import ReadinessDiagnostic from '../components/ReadinessDiagnostic'
import Process from '../components/Process'
import CareerCapsule from '../components/CareerCapsule'
import IndustriesGrid from '../components/IndustriesGrid'
import Wins from '../components/Wins'
import FAQ from '../components/FAQ'
import ConfidentialityBadge from '../components/ConfidentialityBadge'

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Ticker />
      <Metrics />
      <BeforeAfterViewer />
      <ReadinessDiagnostic />
      <Process />
      <CareerCapsule />
      <IndustriesGrid />
      <Wins />
      <FAQ />
      <section className="container-x pb-20">
        <ConfidentialityBadge />
      </section>
    </PageShell>
  )
}
