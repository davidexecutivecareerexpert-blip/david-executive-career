import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Clock3, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

type Article = {
  id: string
  category: string
  readTime: string
  title: string
  excerpt: string
  paragraphs: string[]
  takeaways: string[]
}

const ARTICLES: Article[] = [
  {
    id: 'retained-search-screening',
    category: 'Executive Search',
    readTime: '7 min read',
    title: 'How Retained Executive Search Partners Screen C-Suite Resumes in 12 Seconds',
    excerpt:
      'The first scan is not about chronology. It is a rapid test of mandate fit, enterprise scope, and whether your track record can solve the board’s immediate problem.',
    paragraphs: [
      'Retained search partners begin with a high-speed relevance test, not a traditional résumé review. In roughly twelve seconds, they are asking whether the candidate has operated at the required enterprise level, navigated comparable complexity, and delivered outcomes that map to the mandate.',
      'The strongest executive dossiers foreground scope before chronology. The opening profile should make the reader understand the size of the operation, the capital and P&L authority held, the stakeholder environment, and the nature of the transformation delivered. A generic summary of “strategic leadership” does not answer any of those questions.',
      'Search consultants also look for evidence that the candidate can move from strategy to execution without losing organizational credibility. A powerful achievement names the commercial constraint, the leadership action, and the measured outcome—then connects that outcome to enterprise value.',
      'Finally, the document must make the candidate easy to classify. Clear sector language, operating-model vocabulary, and the right executive taxonomy help a partner place the leader inside the search architecture. Precision creates confidence; ambiguity creates friction.',
    ],
    takeaways: [
      'Lead with mandate fit, enterprise scope, and measurable value.',
      'Translate responsibilities into board-relevant outcomes.',
      'Use search terminology without sacrificing human clarity.',
    ],
  },
  {
    id: 'p-and-l-board-governance',
    category: 'VP to CXO',
    readTime: '8 min read',
    title: 'Structuring P&L Impact & Board Governance for VP-to-CXO Transitions',
    excerpt:
      'CXO positioning requires a deliberate shift from functional excellence to enterprise stewardship, capital allocation, governance, and board-level decision architecture.',
    paragraphs: [
      'A VP résumé often succeeds because it proves functional depth. A CXO dossier must prove broader judgment: how the leader allocates capital, manages enterprise risk, aligns stakeholders, and turns a portfolio of choices into durable shareholder or stakeholder value.',
      'P&L framing should therefore move beyond revenue and cost. State the size of the portfolio, the economic model, the margin or cash-flow levers, and the decision rights you held. Then show how you changed the trajectory—not merely how you monitored it.',
      'Board governance is equally important. Cite the committees, investment decisions, risk conversations, and strategic trade-offs in which you participated. Avoid invented board language; instead, demonstrate the level of transparency, accountability, and foresight expected of an enterprise leader.',
      'The most credible VP-to-CXO narrative makes the step-up visible. It links operational mastery to enterprise outcomes, establishes a clear leadership philosophy, and shows that the candidate already behaves at the next level before the title arrives.',
    ],
    takeaways: [
      'Frame P&L ownership around capital, margin, and strategic choices.',
      'Show governance through decisions, not decorative committee labels.',
      'Build a progression arc that proves readiness for enterprise authority.',
    ],
  },
  {
    id: 'cross-border-positioning',
    category: 'Global Mobility',
    readTime: '6 min read',
    title: 'Cross-Border Executive Positioning: Competing for London, New York, and Dubai Mandates',
    excerpt:
      'Global mandates reward leaders who can translate regional success into an internationally credible narrative without losing the specificity that makes their experience valuable.',
    paragraphs: [
      'Executives competing across London, New York, and Dubai face a subtle positioning challenge: their experience is real, but its relevance may not be immediately legible to a hiring committee operating in another regulatory, cultural, or commercial context.',
      'The answer is disciplined translation. Convert market-specific achievements into universal measures—revenue and margin, capital deployed, workforce scale, regulatory complexity, multi-market expansion, and the speed or quality of transformation. Explain the context only where it changes the interpretation of the result.',
      'Each market still carries distinct expectations. London mandates often emphasize governance, regulated complexity, and international stakeholder alignment. New York searches frequently reward scale, growth velocity, and direct commercial ownership. Dubai opportunities may prioritize transformation, regional expansion, and the ability to build in high-growth environments.',
      'A globally credible dossier does not flatten those distinctions. It presents a coherent leadership proposition while showing how the candidate can adapt the operating model to different market conditions.',
    ],
    takeaways: [
      'Use universal metrics to make regional achievements portable.',
      'Calibrate the narrative to each market without becoming generic.',
      'Prove cross-border adaptability through operating-model evidence.',
    ],
  },
]

export default function ArticlesPreview() {
  const [selected, setSelected] = useState<Article | null>(null)

  useEffect(() => {
    if (!selected) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [selected])

  return (
    <section className="border-t border-hairline bg-obsidian py-24 text-white sm:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow text-white/55">Executive intelligence</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
              Strategy for the decisions that shape your next mandate.
            </h2>
          </div>
          <Link to="/insights" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
            Explore all insights <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 lg:grid-cols-3">
          {ARTICLES.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.1} className="h-full">
              <article className="flex h-full min-h-[390px] flex-col justify-between bg-obsidian p-7 sm:p-9">
                <div>
                  <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-white/50">
                    <span className="text-emerald-verify">{article.category}</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap"><Clock3 size={13} /> {article.readTime}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold leading-snug">{article.title}</h3>
                  <p className="mt-5 text-sm leading-relaxed text-white/65">{article.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:text-emerald-verify"
                >
                  Read full briefing <ArrowRight size={15} />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-dialog-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-7 text-ink shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close briefing"
                className="absolute right-5 top-5 rounded-full border border-hairline p-2"
              >
                <X size={17} />
              </button>
              <p className="pr-12 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">
                {selected.category} · {selected.readTime}
              </p>
              <h3 id="article-dialog-title" className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
                {selected.title}
              </h3>
              <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-charcoal/80">
                {selected.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="mt-8 rounded-xl border border-emerald-verify/25 bg-emerald-verify/5 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-verify">Key takeaways</p>
                <ul className="mt-4 space-y-3">
                  {selected.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex gap-3 text-sm leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-verify" />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
