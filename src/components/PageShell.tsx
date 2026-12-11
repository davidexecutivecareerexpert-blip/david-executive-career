import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { BookingProvider } from '../BookingContext'
import ClassicBackground from './ClassicBackground'
import Navbar from './Navbar'
import Footer from './Footer'
import BookingModal from './BookingModal'

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      <div className="relative min-h-screen text-ink">
        <ClassicBackground />
        <Navbar />
        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {children}
        </motion.main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  )
}
