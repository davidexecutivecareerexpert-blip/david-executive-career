import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Linkedin, FileSignature, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react'
import { useBooking } from '../BookingContext'

type AssetTab = 'linkedin' | 'cover-letter'

export default function ExecutiveSuiteShowcase() {
  const [tab, setTab] = useState<AssetTab>('linkedin')
  const [mode, setMode] = useState<'after' | 'before'>('after')
  const { openBooking } = useBooking()

  return (
    <section className="py-12 md:py-16">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
              <Sparkles size={14} /> 360° Executive Brand Ecosystem
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Beyond the Resume: LinkedIn &amp; Boardroom Narratives
            </h2>
            <p className="mt-3 max-w-2xl text-base text-charcoal/75">
              Retained headhunters cross-reference your resume against your LinkedIn footprint and executive pitch before initiating outreach.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-hairline bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setTab('linkedin')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                tab === 'linkedin' ? 'bg-ink text-white' : 'text-charcoal/70 hover:text-ink'
              }`}
            >
              <Linkedin size={14} />
              <span>LinkedIn Authority</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('cover-letter')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                tab === 'cover-letter' ? 'bg-ink text-white' : 'text-charcoal/70 hover:text-ink'
              }`}
            >
              <FileSignature size={14} />
              <span>Executive Pitch Letter</span>
            </button>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-hairline bg-white/95 p-6 shadow-sm backdrop-blur-sm md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMode('before')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  mode === 'before'
                    ? 'bg-red-950/10 text-red-900 ring-1 ring-red-900/20'
                    : 'bg-alabaster text-charcoal/60 hover:text-ink'
                }`}
              >
                Before: Generic Profile
              </button>
              <button
                type="button"
                onClick={() => setMode('after')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  mode === 'after'
                    ? 'bg-emerald-800 text-white'
                    : 'bg-alabaster text-charcoal/60 hover:text-ink'
                }`}
              >
                After: David Executive Edition
              </button>
            </div>
            <span className="text-xs font-medium text-charcoal/55">
              Verified Client Brand Transformation
            </span>
          </div>

          <AnimatePresence mode="wait">
            {tab === 'linkedin' ? (
              <motion.div
                key={`li-${mode}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="pt-8"
              >
                {mode === 'before' ? (
                  <div className="rounded-2xl border border-hairline bg-alabaster/70 p-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-red-800/80">
                      Weak Recruiter Visibility • Passive Headline
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-charcoal">
                      Finance Manager at Apex Holdings | CPA | Looking for New Opportunities
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
                      Experienced finance professional with over 12 years of experience in accounting, budgeting, financial reporting, and team supervision. Hardworking and detail-oriented leader seeking senior finance roles.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    <div className="rounded-2xl border border-ink/15 bg-alabaster/40 p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700/10 px-3 py-1 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 size={13} /> 4.8x Executive Search Appearance Rate
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-ink md:text-2xl">
                        VP of Finance &amp; Capital Strategy | Scaling Multi-Market SaaS &amp; FinTech ($20M to $110M ARR) | M&amp;A &amp; Board Governance
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-charcoal/85">
                        I partner with CEOs, Boards, and Private Equity sponsors to lead capital-efficient growth across EMEA and North America. Over the past decade, I have led $180M+ in institutional debt/equity raises, integrated 4 cross-border acquisitions, and expanded EBITDA margins by 1,100 bps.
                      </p>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-white p-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">
                          Why This Works
                        </p>
                        <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-charcoal/80">
                          <li>• Replaces passive job-seeking lines with P&amp;L scale ($20M to $110M).</li>
                          <li>• Embeds exact keywords retained search firms filter for (M&amp;A, Board Governance).</li>
                          <li>• Opens in first-person executive voice that commands peer-level respect.</li>
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() => openBooking({
                          source: 'home',
                          track: 'Full Executive Branding Suite',
                          focus: 'Full Executive Branding Suite',
                          context: 'Align the executive resume, LinkedIn profile, and leadership biography.',
                        })}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:underline"
                      >
                        <span>Upgrade Your LinkedIn Footprint</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={`cl-${mode}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="pt-8"
              >
                {mode === 'before' ? (
                  <div className="rounded-2xl border border-hairline bg-alabaster/70 p-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-red-800/80">
                      Generic Template Opening • Instantly Skipped
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                      Dear Hiring Manager, I am writing to express my strong interest in the Chief Operating Officer position advertised on your website. Please find attached my resume for your review. I believe my 15 years of management experience make me a strong candidate...
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    <div className="rounded-2xl border border-ink/15 bg-alabaster/40 p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700/10 px-3 py-1 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 size={13} /> Board-Level Value Proposition Hook
                      </div>
                      <p className="mt-3 font-serif text-base italic text-ink">
                        Scaling enterprise logistics across 14 regional hubs while cutting unit fulfillment cost by 28% requires turning operational bottlenecks into predictive systems, the exact mandate I led at Meridian Logistics.
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                        Following your recent Series C expansion into European distribution corridors, your board faces the dual challenge of rapid throughput scaling and margin protection. Over the past 4 years, I led a $42M supply-chain transformation that lifted on-time SLA performance to 99.4% and created $6.8M in annual working capital.
                      </p>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-white p-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">
                          Executive Strategy
                        </p>
                        <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-charcoal/80">
                          <li>• Opens with a commercial thesis tied directly to the company expansion phase.</li>
                          <li>• Proves immediate ROI in paragraph one rather than summarizing old job duties.</li>
                          <li>• Doubles as an outreach brief for direct CEO and Board Chair introductions.</li>
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() => openBooking({
                          source: 'home',
                          track: 'C-Suite & Boardroom Advisory',
                          focus: 'C-Suite & Boardroom Advisory',
                          context: 'Position the leadership record for C-suite and board appointments.',
                        })}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:underline"
                      >
                        <span>Request Bespoke Executive Pitch</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
