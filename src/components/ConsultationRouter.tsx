import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ClipboardCheck, Compass, Target, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useBooking } from '../BookingContext'

export default function ConsultationRouter() {
  const { routerOpen, request, closeConsultationRouter } = useBooking()
  const assessmentSource = ['insights', 'diagnostic', 'compensation'].includes(request.source)
  const params = new URLSearchParams()
  params.set('source', request.source)
  if (request.track) params.set('track', request.track)
  if (request.focus) params.set('focus', request.focus)
  if (request.context) params.set('context', request.context)
  if (request.region) params.set('region', request.region)
  const bookPath = `/book?${params.toString()}`

  useEffect(() => {
    if (!routerOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeConsultationRouter()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [routerOpen, closeConsultationRouter])

  return (
    <AnimatePresence>
      {routerOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeConsultationRouter}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="consultation-router-title"
            onClick={(event) => event.stopPropagation()}
            initial={{ y: 28, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-hairline bg-white p-6 sm:rounded-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={closeConsultationRouter}
              aria-label="Close consultation options"
              className="absolute right-4 top-4 rounded-full border border-hairline p-2 text-charcoal/60 transition hover:border-ink hover:text-ink"
            >
              <X size={16} />
            </button>

            <p className="eyebrow">Private executive advisory</p>
            <h2 id="consultation-router-title" className="mt-3 pr-9 font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl">
              {assessmentSource ? 'Choose how to use your findings.' : 'Choose the right next step.'}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/70">
              {assessmentSource
                ? 'Continue to a confidential dossier with your focus attached, or review the positioning diagnostic first.'
                : 'Submit your executive dossier, compare advisory tracks, or assess your positioning before you proceed.'}
            </p>
            {request.focus && (
              <div className="mt-5 rounded-xl border border-emerald-700/15 bg-emerald-700/[0.04] px-4 py-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-800">Consultation focus</p>
                <p className="mt-1 text-sm font-semibold text-ink">{request.focus}</p>
                {request.context && <p className="mt-1 text-xs leading-relaxed text-charcoal/65">{request.context}</p>}
              </div>
            )}

            <div className="mt-6 grid gap-3">
              <Link
                to={bookPath}
                onClick={closeConsultationRouter}
                className="group flex items-center justify-between gap-4 rounded-xl bg-ink p-4 text-white transition hover:bg-[#20252B] sm:p-5"
              >
                <span className="flex items-start gap-3">
                  <ClipboardCheck size={19} className="mt-0.5 shrink-0 text-emerald-verify" />
                  <span>
                    <span className="block font-semibold">Submit Executive Dossier &amp; Resume</span>
                    <span className="mt-1 block text-xs leading-relaxed text-white/60">
                      Carry the selected focus into the confidential intake.
                    </span>
                  </span>
                </span>
                <ArrowRight size={17} className="shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>

              <div className="grid gap-3 sm:grid-cols-2">
                <Link
                  to="/services"
                  onClick={closeConsultationRouter}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-alabaster/60 p-4 text-sm font-semibold text-ink transition hover:border-ink/30 hover:bg-white"
                >
                  <span className="flex items-center gap-2"><Compass size={17} className="text-emerald-700" /> Explore Advisory Tracks</span>
                  <ArrowRight size={15} className="shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/insights#executive-diagnostic"
                  onClick={closeConsultationRouter}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-alabaster/60 p-4 text-sm font-semibold text-ink transition hover:border-ink/30 hover:bg-white"
                >
                  <span className="flex items-center gap-2"><Target size={17} className="text-emerald-700" /> Run Positioning Diagnostic First</span>
                  <ArrowRight size={15} className="shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
