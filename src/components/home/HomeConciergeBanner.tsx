import { ArrowRight, ShieldCheck } from 'lucide-react'
import { useBooking } from '../../BookingContext'

export default function HomeConciergeBanner() {
  const { openConsultationRouter } = useBooking()

  return (
    <section className="bg-[#0B0D10] py-12 text-white md:py-16">
      <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Private executive audit</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Make the next leadership move with a clearer position.</h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/60">
            Discuss your current market position, target mandate, and the evidence required to move with confidence.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openConsultationRouter({
            source: 'home',
            focus: 'Executive career audit',
            context: 'Discuss current market position, target mandate, and the evidence required for the next move.',
          })}
          className="btn-primary relative z-20 pointer-events-auto shrink-0 cursor-pointer bg-white !text-ink hover:bg-emerald-verify"
        >
          <ShieldCheck size={15} /> Start Your Executive Audit <ArrowRight size={15} />
        </button>
      </div>
    </section>
  )
}
