import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Clock, X, ArrowRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import { useBooking } from '../BookingContext'

interface Article {
  id: string
  category: string
  readTime: string
  title: string
  excerpt: string
  body: string[]
}

const ARTICLES: Article[] = [
  {
    id: 'retained-search-filters',
    category: 'Executive Search Strategy',
    readTime: '4 min read',
    title: 'Why 90% of Director & VP Resumes Fail Retained Executive Search Filters',
    excerpt:
      'Retained headhunters do not read resumes like traditional HR recruiters. Here is how executive search partners evaluate P&L ownership within the first 12 seconds.',
    body: [
      'When an organization retains an executive search firm to fill a Vice President or C-Suite mandate, the search partner is not looking for someone who can simply "manage operations." They are looking for a leader who has already solved the exact commercial bottleneck their board is facing.',
      'The most common mistake senior professionals make is carrying forward a resume structure built early in their career—long bullet lists describing daily responsibilities, committee memberships, and routine oversight.',
      'To pass retained search scrutiny, the top third of your first page must immediately establish your enterprise scope: budget authority, team size, geographic footprint, and 3 to 4 undeniable commercial transformations backed by hard numbers.',
    ],
  },
  {
    id: 'ats-for-executives',
    category: 'ATS & Digital Architecture',
    readTime: '5 min read',
    title: 'Modern ATS Architecture for Senior Leaders: Balancing Design & Parseability',
    excerpt:
      'Over-designed two-column graphic templates frequently scramble executive data inside enterprise Applicant Tracking Systems. Learn how clean editorial typography wins.',
    body: [
      'Many executives assume that paying for a flashy, multi-column graphic resume template will make them stand out. In reality, modern enterprise ATS parsers often read columns out of sequence—merging job dates with company names and stripping critical leadership keywords.',
      'True executive luxury relies on classic editorial restraint: crisp hierarchy, authoritative serif headings, generous whitespace, and a clean single-column flow that parses with 99%+ accuracy across Workday, Greenhouse, Taleo, and Lever.',
      'When your document is structurally clean, both automated screening algorithms and human board members absorb your career trajectory effortlessly.',
    ],
  },
  {
    id: 'cross-border-positioning',
    category: 'Global Career Mobility',
    readTime: '4 min read',
    title: 'Positioning Your Leadership Track Record for International & Remote Board Roles',
    excerpt:
      'Transitioning across borders—whether targeting North America, Europe, the Middle East, or global remote leadership—requires translating local wins into universal metrics.',
    body: [
      'A regional achievement that sounds impressive locally can lose impact abroad if international hiring committees lack context on company scale or market share.',
      'The solution is universal commercial translation: anchoring your accomplishments in percentages, USD/EUR revenue equivalents, multi-market compliance standards, and cross-functional stakeholder alignment.',
      'Pairing an internationally calibrated resume with a cohesive LinkedIn executive narrative ensures global recruiters find you organically when sourcing cross-border talent.',
    ],
  },
]

function InsightsContent() {
  const [selected, setSelected] = useState<Article | null>(null)
  const { openBooking } = useBooking()

  return (
    <div className="pt-28 pb-24">
      <section className="container-x">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
          Executive Briefings &amp; Insights
        </span>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Intelligence on Executive Positioning &amp; Global Search
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 md:text-lg">
          Strategic perspectives from David Executive Career on navigating boardroom hiring, ATS architecture, and career transitions.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ARTICLES.map((art, idx) => (
            <motion.article
              key={art.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => setSelected(art)}
              className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-hairline bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-ink"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-charcoal/55">
                  <span className="font-semibold uppercase tracking-wider text-emerald-800">
                    {art.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} /> {art.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-xl font-semibold leading-snug text-ink group-hover:underline">
                  {art.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{art.excerpt}</p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
                <span>Read Briefing</span>
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-hairline bg-white p-7 shadow-2xl md:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close article"
                className="absolute right-5 top-5 rounded-full border border-hairline p-2 text-charcoal hover:border-ink hover:text-ink"
              >
                <X size={18} />
              </button>
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
                {selected.category} • {selected.readTime}
              </span>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-ink md:text-3xl">
                {selected.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/80">
                {selected.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-8 border-t border-hairline pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setSelected(null)
                    openBooking()
                  }}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <span>Discuss Your Positioning With David</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function InsightsPage() {
  return (
    <PageShell>
      <InsightsContent />
    </PageShell>
  )
}
