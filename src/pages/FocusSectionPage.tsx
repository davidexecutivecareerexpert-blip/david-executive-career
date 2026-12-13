import { useEffect, useMemo } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useBooking, type ConsultationSource } from '../BookingContext'
import {
  SITE_BUILDER_PAGES,
  useSiteBuilderConfig,
  type FocusPageLayoutPreset,
  type SiteBuilderPageId,
  type SiteBuilderSectionConfig,
} from '../lib/siteBuilder'

interface MatchedSection {
  pageId: SiteBuilderPageId
  pageLabel: string
  sectionId: string
  label: string
  config: SiteBuilderSectionConfig
}

function slugifySection(label: string, sectionId: string): string {
  const base = (label || sectionId.replace(/^custom-/, '').replace(/-[a-z0-9]+$/i, ''))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return base || 'executive-brief'
}

const DEFAULT_BRIEF_PILLARS = [
  {
    step: '01 · Mandate Clarity',
    detail: 'Align executive positioning, boardroom proof, and leadership scope around this exact focus area.',
  },
  {
    step: '02 · Evidence & Narrative',
    detail: 'Translate commercial outcomes, P&L impact, and cross-functional wins into decision-grade assets.',
  },
  {
    step: '03 · Execution Path',
    detail: 'Move directly into a tailored 1-on-1 strategy session or targeted advisory track.',
  },
]

/**
 * Where "Back" should go when there is no in-app history to return to (direct visit, shared link, new tab).
 * Order: an explicit `state.from` or `?from=admin`, then an /admin referrer (opened from the Site Builder),
 * otherwise the public home page. Visitors are never sent to the admin login by default.
 */
function fallbackBackTarget(state: unknown, search: string): string {
  const fromState = state && typeof state === 'object' ? (state as { from?: unknown }).from : undefined
  if (typeof fromState === 'string' && fromState.startsWith('/') && !fromState.startsWith('//')) return fromState
  if (new URLSearchParams(search).get('from') === 'admin') return '/admin'
  try {
    if (document.referrer) {
      const ref = new URL(document.referrer)
      if (ref.origin === window.location.origin && ref.pathname.startsWith('/admin')) return '/admin'
    }
  } catch {
    // malformed referrer: ignore and use the public default
  }
  return '/'
}

export default function FocusSectionPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const handleBack = () => {
    // react-router stores its own entry index; > 0 means there is an earlier in-app page to return to
    const idx = typeof window !== 'undefined' ? (window.history.state as { idx?: unknown } | null)?.idx : undefined
    if (typeof idx === 'number' && idx > 0) {
      navigate(-1)
    } else {
      navigate(fallbackBackTarget(location.state, location.search), { replace: true })
    }
  }
  const { openConsultationRouter } = useBooking()
  const { config, loading } = useSiteBuilderConfig()

  const matched = useMemo<MatchedSection | null>(() => {
    const cleanSlug = (slug || '').trim().toLowerCase()
    const pageIds = Object.keys(SITE_BUILDER_PAGES) as SiteBuilderPageId[]

    for (const pageId of pageIds) {
      const pageSections = config?.pages?.[pageId]?.sections || {}
      for (const [sectionId, secCfg] of Object.entries(pageSections)) {
        if (!secCfg || secCfg.visible === false) continue
        const targetSlug = (secCfg.ctaTarget || '').replace(/^\/focus\//, '').toLowerCase()
        const derivedSlug = slugifySection(secCfg.label || secCfg.heading || sectionId, sectionId)
        if (cleanSlug && (targetSlug === cleanSlug || derivedSlug === cleanSlug || sectionId.toLowerCase() === cleanSlug)) {
          return {
            pageId,
            pageLabel: SITE_BUILDER_PAGES[pageId].label,
            sectionId,
            label: secCfg.label || secCfg.heading || sectionId,
            config: secCfg,
          }
        }
      }
    }

    return null
  }, [config, slug])

  const title = matched?.config.heading || matched?.label || 'Executive Mandate Brief'
  const eyebrow = matched?.config.eyebrow || `${matched?.pageLabel || 'Executive'} Focus Brief`
  const subheading =
    matched?.config.subheading ||
    'Focused advisory scope, strategic positioning, and action steps built from your Site Builder section.'
  const body =
    matched?.config.body ||
    'This dedicated focus page expands on your selected section so visitors clicking the section action button land on a clear, structured page aligned with that exact mandate.'
  const ctaLabel = matched?.config.ctaText || 'Book Private Executive Consultation'
  const layout: FocusPageLayoutPreset = matched?.config.focusLayout || 'executive-brief'

  const customDeliverables = useMemo(
    () =>
      (matched?.config.focusDeliverables || [])
        .map((item) => item.trim())
        .filter(Boolean),
    [matched?.config.focusDeliverables]
  )

  const unavailable = !matched && !loading

  // Keep missing or hidden briefs out of search indexes
  useEffect(() => {
    if (!unavailable) return
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => { meta.remove() }
  }, [unavailable])

  if (!matched) {
    return (
      <div className="min-h-screen flex flex-col bg-alabaster text-ink">
        <Navbar />
        <main className="flex-1">
          <section className="container-x max-w-2xl py-28 text-center">
            {unavailable ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/60">Brief unavailable</p>
                <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">This focus brief isn&rsquo;t available.</h1>
                <p className="mt-4 text-base leading-relaxed text-charcoal/75">
                  The link may be out of date, or this section is not currently published.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button type="button" onClick={handleBack} className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink">
                    <ArrowLeft size={14} /> Go Back
                  </button>
                  <Link to="/" className="btn-primary inline-flex items-center gap-2">Return to Home</Link>
                  <Link to="/book" className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink">
                    Open Consultation Intake
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-sm text-charcoal/60" role="status">Loading focus brief…</p>
            )}
          </section>
        </main>
        <Footer />
      </div>
    )
  }

  const handlePrimaryAction = () => {
    const source: ConsultationSource = matched?.pageId || 'home'
    openConsultationRouter({
      source,
      focus: title,
      context: body,
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Navbar />
      <main className="flex-1">
        {layout === 'split-dossier' ? (
          <section className="border-b border-hairline bg-white py-14 md:py-20">
            <div className="container-x max-w-5xl">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/70 hover:text-ink"
              >
                <ArrowLeft size={14} /> Back to Previous View
              </button>

              <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-900">
                    <Sparkles size={13} /> {eyebrow}
                  </div>
                  <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
                    {loading ? 'Loading focus brief…' : title}
                  </h1>
                  <p className="mt-4 text-lg font-medium leading-relaxed text-charcoal/85">{subheading}</p>
                  <p className="mt-4 text-base leading-relaxed text-charcoal/75">{body}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handlePrimaryAction}
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight size={16} />
                    </button>
                    <Link
                      to="/book"
                      className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink"
                    >
                      <span>Open Consultation Intake</span>
                    </Link>
                  </div>
                </div>

                <aside className="rounded-2xl border border-hairline bg-alabaster/70 p-6 shadow-sm lg:col-span-5">
                  <div className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
                    Engagement Deliverables
                  </div>
                  <ul className="mt-4 space-y-3.5">
                    {(customDeliverables.length > 0
                      ? customDeliverables
                      : DEFAULT_BRIEF_PILLARS.map((p) => `${p.step.replace(/^\d+\s*·\s*/, '')}: ${p.detail}`)
                    ).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal/85">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </div>
          </section>
        ) : (
          <section className="border-b border-hairline bg-white py-14 md:py-20">
            <div className="container-x max-w-4xl">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/70 hover:text-ink"
              >
                <ArrowLeft size={14} /> Back to Previous View
              </button>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-900">
                <Sparkles size={13} /> {eyebrow}
              </div>

              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
                {loading ? 'Loading focus brief…' : title}
              </h1>

              <p className="mt-4 text-lg font-medium leading-relaxed text-charcoal/85">{subheading}</p>
              <p className="mt-4 text-base leading-relaxed text-charcoal/75">{body}</p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handlePrimaryAction}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight size={16} />
                </button>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink"
                >
                  <span>Open Consultation Intake</span>
                </Link>
              </div>
            </div>
          </section>
        )}

        <section className="py-12 md:py-16">
          <div className="container-x max-w-4xl space-y-8">
            {layout !== 'split-dossier' && (
              <>
                {customDeliverables.length > 0 ? (
                  <div className="rounded-2xl border border-hairline bg-white p-6 md:p-8 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
                        Key Mandate Deliverables
                      </div>
                      <span className="rounded-full bg-alabaster px-3 py-0.5 text-[11px] font-medium text-charcoal/70">
                        {customDeliverables.length} Deliverable{customDeliverables.length === 1 ? '' : 's'}
                      </span>
                    </div>
                    {layout === 'deliverables-grid' ? (
                      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {customDeliverables.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col justify-between rounded-xl border border-hairline bg-alabaster/60 p-4 shadow-2xs"
                          >
                            <div className="flex items-start gap-2.5">
                              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-700" />
                              <span className="text-sm font-medium leading-relaxed text-ink">{item}</span>
                            </div>
                            <span className="mt-3 inline-flex w-fit rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-charcoal/60 border border-hairline">
                              Deliverable 0{idx + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {customDeliverables.map((item, idx) => (
                          <div
                            key={idx}
                            className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/50 px-4 py-2 text-sm text-ink"
                          >
                            <CheckCircle2 size={15} className="shrink-0 text-emerald-700" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid gap-6 md:grid-cols-3">
                    {DEFAULT_BRIEF_PILLARS.map((item) => (
                      <div key={item.step} className="rounded-2xl border border-hairline bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-800">
                          <CheckCircle2 size={14} /> {item.step}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {matched?.config.markup && (
              <div className="rounded-2xl border border-hairline bg-white p-6 shadow-sm">
                <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-charcoal/60">
                  Section Architectural Detail
                </div>
                <div
                  className="prose max-w-none text-ink overflow-hidden"
                  dangerouslySetInnerHTML={{
                    __html: matched.config.markup
                      .replace(/\bclassName=/g, 'class=')
                      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ''),
                  }}
                />
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
