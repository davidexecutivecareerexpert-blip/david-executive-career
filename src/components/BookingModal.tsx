import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useBooking } from '../BookingContext'
import ExecutiveIntakeForm from './ExecutiveIntakeForm'

export default function BookingModal() {
  const { open, closeBooking, request } = useBooking()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeBooking()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open, closeBooking])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeBooking}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Request a consultation"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white p-7 sm:rounded-2xl sm:p-9"
          >
            <button onClick={closeBooking} aria-label="Close" className="absolute right-4 top-4 rounded-full border border-hairline p-2"><X size={16} /></button>
            <ExecutiveIntakeForm
              key={`${open}-${request.source}-${request.track ?? ''}-${request.focus ?? ''}-${request.context ?? ''}`}
              initialPackage={request.track}
              initialFocus={request.focus}
              initialContext={request.context}
              initialRegion={request.region}
              compact
              onClose={closeBooking}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
