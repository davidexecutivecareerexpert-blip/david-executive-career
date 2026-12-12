import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { BookingProvider } from '../BookingContext'
import ClassicBackground from './ClassicBackground'
import IntroSplash from './IntroSplash'
import ScrollProgressBar from './ScrollProgressBar'
import Navbar from './Navbar'
import Footer from './Footer'
import BookingModal from './BookingModal'
import ConsultationRouter from './ConsultationRouter'

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      <IntroSplash />
      <ScrollProgressBar />
      <div className="relative min-h-screen bg-[#EAE6DC] text-ink">
        <ClassicBackground />
        <Navbar />
        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative z-10"
        >
          {children}
        </motion.main>
        <div className="relative z-10">
          <Footer />
        </div>
        <ConsultationRouter />
        <BookingModal />
      </div>
    </BookingProvider>
  )
}
