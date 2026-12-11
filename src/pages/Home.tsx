import { BookingProvider } from '../BookingContext'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Metrics from '../components/Metrics'
import BeforeAfterViewer from '../components/BeforeAfterViewer'
import Process from '../components/Process'
import CareerCapsule from '../components/CareerCapsule'
import Wins from '../components/Wins'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'

export default function Home() {
  return (
    <BookingProvider>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Metrics />
        <BeforeAfterViewer />
        <Process />
        <CareerCapsule />
        <Wins />
        <FAQ />
      </main>
      <Footer />
      <BookingModal />
    </BookingProvider>
  )
}
