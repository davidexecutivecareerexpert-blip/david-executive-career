import { ArrowRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import BeforeAfterViewer from '../components/BeforeAfterViewer'
import ResumeDiffSlider from '../components/ResumeDiffSlider'
import ConfidentialDossiers from '../components/ConfidentialDossiers'
import ReadinessDiagnostic from '../components/ReadinessDiagnostic'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import { useBooking } from '../BookingContext'
import { AuraCard, AuraReveal } from '../components/AuraReveal'
import SeoHead from '../components/SeoHead'
import DossierLeadMagnet from '../components/DossierLeadMagnet'

function TransformationsContent() {
  const { openConsultationRouter } = useBooking()

  return (
    <div className="pt-24 pb-12 md:pt-28 md:pb-16">
      <AuraReveal beat={1} variant="glide-left">
      <section className="container-x">
        <ConfidentialityBadge compact />
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Executive Resume Transformations &amp; Before/After Lab
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 md:text-lg">
          Inspect how generic operational job descriptions are re-engineered into board-ready, ATS-verified leadership narratives.
        </p>
      </section>
      </AuraReveal>

      <AuraReveal beat={2} variant="glide-right"><BeforeAfterViewer /></AuraReveal>
      <ResumeDiffSlider />
      <ConfidentialDossiers />
      <AuraReveal beat={3} variant="glide-left"><ReadinessDiagnostic /></AuraReveal>

      <AuraReveal beat={0} variant="glide-right">
        <section className="container-x">
          <DossierLeadMagnet />
        </section>
      </AuraReveal>

      <AuraReveal beat={0} variant="glide-right">
      <section className="container-x">
        <AuraCard className="rounded-3xl bg-white p-8 text-center md:p-12">
          <h2 className="font-serif text-2xl font-semibold text-ink md:text-3xl">
            Ready to Transform Your Executive Narrative?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/70 md:text-base">
            Submit your current resume for a confidential 1-on-1 strategic audit with David.
          </p>
          <button
            type="button"
            onClick={() => openConsultationRouter({
              source: 'transformations',
              focus: 'Confidential executive narrative review',
              context: 'Translate operating achievements into a board-ready value mandate.',
            })}
            className="btn-primary mt-6 inline-flex items-center gap-2"
          >
            <span>Request Confidential Audit</span>
            <ArrowRight size={16} />
          </button>
        </AuraCard>
      </section>
      </AuraReveal>
    </div>
  )
}

export default function TransformationsPage() {
  return (
    <PageShell>
      <SeoHead title="Executive Resume Transformations | David Executive Career" description="Inspect board-ready executive resume transformations and request a private career audit." path="/transformations" />
      <TransformationsContent />
    </PageShell>
  )
}
