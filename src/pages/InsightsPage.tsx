import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock3, X } from 'lucide-react'
import PageShell from '../components/PageShell'
import { useBooking } from '../BookingContext'
import { handleArticleImageError, useArticles, type ExecutiveArticle } from '../lib/articlesStore'
import ArticleReviews from '../components/ArticleReviews'
import { AuraReveal, AuraStaggerGroup, AuraStaggerItem } from '../components/AuraReveal'

const FILTERS = ['All Briefings', 'C-Suite Positioning', 'Executive Search', 'Board & Compensation'] as const
type Filter = typeof FILTERS[number]

function InsightsContent() {
  const articles = useArticles()
  const [filter, setFilter] = useState<Filter>('All Briefings')
  const [selected, setSelected] = useState<ExecutiveArticle | null>(null)
  const { openBooking } = useBooking()

  const filtered = useMemo(
    () => filter === 'All Briefings' ? articles : articles.filter((article) => article.category === filter),
    [articles, filter],
  )

  useEffect(() => {
    if (!selected) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', close)
    }
  }, [selected])

  return (
    <div className="pt-28 pb-24">
      <section className="container-x">
        <AuraReveal beat={1} variant="glide-left">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
          Executive Briefings &amp; Insights
        </span>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Intelligence for executive positioning, search, and total-reward strategy.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 md:text-lg">
          Strategic perspectives on boardroom hiring, P&amp;L authority, executive search, and compensation architecture.
        </p>
        </AuraReveal>

        <AuraReveal beat={2} variant="glide-right">
        <div className="mt-10 flex flex-wrap gap-2" aria-label="Filter executive briefings">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                filter === item ? 'border-ink bg-ink text-white' : 'border-hairline bg-white text-charcoal/70 hover:border-ink'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        </AuraReveal>

        <AuraStaggerGroup className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((article, index) => (
            <AuraStaggerItem key={article.id}>
            <motion.article
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group flex min-h-[430px] flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-ink"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={article.coverImage}
                  alt=""
                  loading="lazy"
                  onError={handleArticleImageError}
                  className="h-full w-full object-cover grayscale-[20%] sepia-[10%] transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-5 font-serif text-[11px] uppercase tracking-[0.2em] text-white/75">Executive Journal</span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.14em] text-charcoal/50">
                  <span className="font-semibold text-emerald-verify">{article.category}</span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap"><Clock3 size={12} /> {article.readTime}</span>
                </div>
                <h2 className="mt-5 font-serif text-xl font-semibold leading-snug text-ink group-hover:underline">{article.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{article.summary}</p>
                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                >
                  Read full briefing <ArrowUpRight size={15} />
                </button>
              </div>
            </motion.article>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>
        {filtered.length === 0 && (
          <p className="mt-10 rounded-2xl border border-hairline bg-white p-8 text-sm text-charcoal/60">
            No briefings are currently published in this category.
          </p>
        )}
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="insights-dialog-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm"
          >
            <motion.article
              initial={{ y: 24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <button type="button" onClick={() => setSelected(null)} aria-label="Close article" className="absolute right-5 top-5 z-10 rounded-full border border-white/30 bg-ink/40 p-2 text-white backdrop-blur-sm">
                <X size={17} />
              </button>
              <div className="relative h-64 overflow-hidden rounded-t-2xl">
                <img
                  src={selected.coverImage}
                  alt=""
                  onError={handleArticleImageError}
                  className="h-full w-full object-cover grayscale-[20%] sepia-[10%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <span className="absolute bottom-5 left-7 font-serif text-xs uppercase tracking-[0.22em] text-white/70">Executive Journal</span>
              </div>
              <div className="p-7 sm:p-10">
                <p className="pr-12 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">
                  {selected.category} · {selected.readTime}
                </p>
                <h2 id="insights-dialog-title" className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{selected.title}</h2>
                <p className="mt-5 text-base leading-relaxed text-charcoal/70">{selected.summary}</p>
                <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-charcoal/80">
                  {selected.body.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
                <div className="mt-8 rounded-xl border border-emerald-verify/20 bg-emerald-verify/[0.045] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-verify">Key takeaways</p>
                  <ul className="mt-4 space-y-3">
                    {selected.takeaways.map((takeaway, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-relaxed"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-verify" />{takeaway}</li>
                    ))}
                  </ul>
                </div>
                <ArticleReviews articleId={selected.id} />
                <button
                  type="button"
                  onClick={() => {
                    setSelected(null)
                    openBooking()
                  }}
                  className="btn-primary mt-8"
                >
                  Discuss Your Positioning <ArrowRight size={15} />
                </button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function InsightsPage() {
  return <PageShell><InsightsContent /></PageShell>
}
