import { ArrowRight, CheckCircle2 } from 'lucide-react'
import PageShell from '../components/PageShell'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import { useBooking } from '../BookingContext'

const STEPS = [
  'Submit your current resume or LinkedIn profile for confidential review.',
  'Receive a tailored strategic scope & engagement recommendation within 24 hours.',
  'Meet 1-on-1 with David to align on target roles, regions, and compensation goals.',
]

function BookContent() {
  const { openBooking } = useBooking()

  return (
    <div className="pt-28 pb-24">
      <section className="container-x">
        <div className="mx-auto max-w-3xl rounded-3xl border border-hairline bg-white/95 p-8 shadow-sm backdrop-blur-sm md:p-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Private Executive Consultation
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            Request Your Confidential Resume &amp; Career Audit
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal/75">
            All engagements are bespoke and quoted strictly by private consultation following a review of your career trajectory and target leadership tier.
          </p>

          <div className="mt-8 space-y-3 border-y border-hairline py-6">
            {STEPS.map((step) => (
              <div key={step} className="flex items-start gap-3 text-sm text-charcoal/85">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-700" />
                <span>{step}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openBooking()}
              className="btn-primary inline-flex items-center gap-2"
            >
              <span>Open Consultation &amp; Resume Upload Form</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="mt-8">
            <ConfidentialityBadge />
          </div>
        </div>
      </section>
    </div>
  )
}

export default function BookPage() {
  return (
    <PageShell>
      <BookContent />
    </PageShell>
  )
}
