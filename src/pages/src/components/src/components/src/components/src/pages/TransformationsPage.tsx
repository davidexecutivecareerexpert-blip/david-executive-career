import { ArrowRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import BeforeAfterViewer from '../components/BeforeAfterViewer'
import ReadinessDiagnostic from '../components/ReadinessDiagnostic'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import { useBooking } from '../BookingContext'

function TransformationsContent() {
  const { openBooking } = useBooking()

  return (
    <div className="pt-28">
      <section className="container-x pb-8">
        <ConfidentialityBadge compact />
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Executive Resume Transformations &amp; Before/After Lab
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 md:text-lg">
          Inspect how generic operational job descriptions are re-engineered into board-ready, ATS-verified leadership narratives.
        </p>
      </section>

      <BeforeAfterViewer />
      <ReadinessDiagnostic />

      <section className="container-x pb-24">
        <div className="rounded-3xl border border-hairline bg-white p-8 text-center md:p-12">
          <h2 className="font-serif text-2xl font-semibold text-ink md:text-3xl">
            Ready to Transform Your Executive Narrative?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/70 md:text-base">
            Submit your current resume for a confidential 1-on-1 strategic audit with David.
          </p>
          <button
            type="button"
            onClick={() => openBooking()}
            className="btn-primary mt-6 inline-flex items-center gap-2"
          >
            <span>Request Confidential Audit</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  )
}

export default function TransformationsPage() {
  return (
    <PageShell>
      <TransformationsContent />
    </PageShell>
  )
}
