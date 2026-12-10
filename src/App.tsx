import { BookingProvider } from './BookingContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Metrics from './components/Metrics'
import BeforeAfter from './components/BeforeAfter'
import Process from './components/Process'
import Capsule from './components/Capsule'
import Wins from './components/Wins'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

export default function App() {
  return (
    <BookingProvider>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Metrics />
        <BeforeAfter />
        <Process />
        <Capsule />
        <Wins />
        <FAQ />
      </main>
      <Footer />
      <BookingModal />
    </BookingProvider>
  )
}
