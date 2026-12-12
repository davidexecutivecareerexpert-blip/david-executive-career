import { ClipboardCheck, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import PageShell from '../components/PageShell'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import ExecutiveIntakeForm from '../components/ExecutiveIntakeForm'
import { useSiteSettings } from '../lib/siteSettings'
import { handleArticleImageError } from '../lib/articlesStore'
import { AuraReveal, AuraStaggerGroup, AuraStaggerItem } from '../components/AuraReveal'
import SeoHead from '../components/SeoHead'

const STEPS = [
  'Submit your current resume or LinkedIn profile for confidential review.',
  'Receive a tailored strategic scope & engagement recommendation within 24 hours.',
  'Meet 1-on-1 with David to align on target roles, regions, and compensation goals.',
]

function BookContent() {
  const { settings } = useSiteSettings()
  const { search } = useLocation()
  const params = new URLSearchParams(search)

  return (
    <div className="pt-24 pb-12 md:pt-28 md:pb-16">
      <section className="container-x">
        <div className="grid items-start gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <AuraReveal beat={1} variant="glide-left" className="lg:sticky lg:top-28">
          <aside>
            <div className="rounded-2xl border border-hairline bg-ink p-7 text-white shadow-xl sm:p-9">
              <div className="relative -mx-7 -mt-7 mb-8 h-44 overflow-hidden rounded-t-2xl sm:-mx-9 sm:-mt-9">
                <img
                  src="https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=1400&q=85"
                  alt="Classic executive architecture"
                  onError={handleArticleImageError}
                  className="h-full w-full object-cover grayscale-[35%] sepia-[18%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
                <span className="absolute bottom-4 left-7 font-serif text-[11px] uppercase tracking-[0.22em] text-white/70 sm:left-9">Confidential Advisory Desk</span>
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55">Private executive consultation</p>
              <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                Your career dossier, reviewed with boardroom precision.
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-white/65">
                This intake establishes the commercial, regional, and leadership context required for a focused executive career audit.
              </p>

              <div className="mt-8 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.045] p-4">
                <span className={`h-2.5 w-2.5 rounded-full ${settings.availabilityStatus === 'accepting' ? 'bg-emerald-verify' : 'bg-amber-400'}`} />
                <div>
                  <p className="text-xs font-semibold">{settings.availabilityText}</p>
                  <p className="mt-1 text-[11px] text-white/45">Live availability · updated from site settings</p>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
                  <ShieldCheck size={16} className="text-emerald-verify" /> NDA confidentiality protocol
                </div>
                <div className="mt-4 flex gap-3 text-sm leading-relaxed text-white/70">
                  <LockKeyhole size={17} className="mt-0.5 shrink-0 text-white/45" />
                  <p>Your dossier is treated as confidential material and used solely to assess fit, scope, and advisory strategy.</p>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
                  <ClipboardCheck size={16} className="text-emerald-verify" /> 3-step audit agenda
                </div>
                <AuraStaggerGroup className="mt-5 space-y-4">
                  {STEPS.map((step, index) => (
                    <AuraStaggerItem key={step}>
                    <div className="flex gap-3 text-sm leading-relaxed text-white/70">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-[11px] font-semibold text-white">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                    </AuraStaggerItem>
                  ))}
                </AuraStaggerGroup>
              </div>

              <div className="mt-8">
                <ConfidentialityBadge compact />
              </div>
            </div>
          </aside>
          </AuraReveal>

          <AuraReveal beat={2} variant="glide-right" className="rounded-2xl border border-hairline bg-white p-7 shadow-sm sm:p-10">
            <ExecutiveIntakeForm
              key={search}
              initialPackage={params.get('track') ?? undefined}
              initialFocus={params.get('focus') ?? undefined}
              initialContext={params.get('context') ?? undefined}
              initialRegion={params.get('region') ?? undefined}
            />
          </AuraReveal>
        </div>
      </section>
    </div>
  )
}

export default function BookPage() {
  return (
    <PageShell>
      <SeoHead title="Private Executive Consultation | David Executive Career" description="Request a confidential executive resume and career audit." path="/book" />
      <BookContent />
    </PageShell>
  )
}
