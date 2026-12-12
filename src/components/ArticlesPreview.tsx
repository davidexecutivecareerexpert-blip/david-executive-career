import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Clock3, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { handleArticleImageError, normalizeArticleCategory, useArticles, type ExecutiveArticle } from '../lib/articlesStore'
import ArticleReviews from './ArticleReviews'

const FILTERS = ['All Briefings', 'C-Suite Positioning', 'Executive Search', 'Board & Compensation'] as const
type Filter = typeof FILTERS[number]

type ArticlesPreviewProps = {
  eyebrow?: string
  title?: string
}

export default function ArticlesPreview({
  eyebrow = 'Executive intelligence',
  title = 'Strategy for the decisions that shape your next mandate.',
}: ArticlesPreviewProps) {
  const articles = useArticles()
  const [filter, setFilter] = useState<Filter>('All Briefings')
  const [selected, setSelected] = useState<ExecutiveArticle | null>(null)
  const visible = useMemo(
    () => filter === 'All Briefings'
      ? articles
      : articles.filter((article) => normalizeArticleCategory(article.category) === normalizeArticleCategory(filter)),
    [articles, filter],
  )

  useEffect(() => {
    if (!selected) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [selected])

  return (
    <section className="border-t border-hairline bg-obsidian py-12 text-white md:py-16">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow text-white/55">{eyebrow}</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">{title}</h2>
          </div>
          <Link to="/articles" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
            Explore all articles <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                filter === item ? 'border-white bg-white text-ink' : 'border-white/20 text-white/65 hover:border-white/60'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 lg:grid-cols-3">
          {visible.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.1} className="h-full">
              <article className="flex h-full min-h-[390px] flex-col justify-between bg-obsidian p-7 sm:p-9">
                <div>
                  <div className="-mx-7 -mt-7 mb-7 h-40 overflow-hidden sm:-mx-9 sm:-mt-9 sm:mb-9">
                    <img src={article.coverImage} alt="" loading="lazy" onError={handleArticleImageError} className="h-full w-full object-cover grayscale-[25%] sepia-[12%]" />
                  </div>
                  <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-white/50">
                    <span className="text-emerald-verify">{article.category}</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap"><Clock3 size={13} /> {article.readTime}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold leading-snug">{article.title}</h3>
                  <p className="mt-5 text-sm leading-relaxed text-white/65">{article.summary}</p>
                </div>
                <button type="button" onClick={() => setSelected(article)} className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:text-emerald-verify">
                  Read full briefing <ArrowRight size={15} />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
        {visible.length === 0 && <p className="mt-8 text-sm text-white/55">No briefings are currently published in this category.</p>}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div role="dialog" aria-modal="true" aria-labelledby="preview-dialog-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm">
            <motion.div initial={{ y: 24, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 16, opacity: 0 }} onClick={(event) => event.stopPropagation()} className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white text-ink shadow-2xl">
              <button type="button" onClick={() => setSelected(null)} aria-label="Close briefing" className="absolute right-5 top-5 z-10 rounded-full border border-white/30 bg-ink/40 p-2 text-white backdrop-blur-sm"><X size={17} /></button>
              <div className="relative h-64 overflow-hidden rounded-t-2xl">
                <img src={selected.coverImage} alt="" onError={handleArticleImageError} className="h-full w-full object-cover grayscale-[25%] sepia-[12%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
              </div>
              <div className="p-7 sm:p-10">
                <p className="pr-12 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">{selected.category} · {selected.readTime}</p>
                <h3 id="preview-dialog-title" className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{selected.title}</h3>
                <p className="mt-5 text-base leading-relaxed text-charcoal/70">{selected.summary}</p>
                <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-charcoal/80">
                  {selected.body.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
                <div className="mt-8 rounded-xl border border-emerald-verify/25 bg-emerald-verify/5 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-verify">Key takeaways</p>
                  <ul className="mt-4 space-y-3">
                    {selected.takeaways.map((takeaway, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-relaxed"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-verify" />{takeaway}</li>
                    ))}
                  </ul>
                </div>
                <ArticleReviews articleId={selected.id} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
