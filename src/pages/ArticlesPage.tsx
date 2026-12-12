import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Clock3, Sparkles, X } from 'lucide-react'
import PageShell from '../components/PageShell'
import { useBooking } from '../BookingContext'
import {
  getArticleSlug,
  handleArticleImageError,
  normalizeArticleCategory,
  useArticles,
  type ExecutiveArticle,
} from '../lib/articlesStore'
import ArticleReviews from '../components/ArticleReviews'
import { AuraCard, AuraReveal, AuraStaggerGroup, AuraStaggerItem } from '../components/AuraReveal'
import SeoHead from '../components/SeoHead'

const FILTERS = ['All Articles', 'C-Suite Positioning', 'Executive Search', 'Board & Compensation'] as const
type Filter = typeof FILTERS[number]

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(`${date}T00:00:00`))

function ArticlesContent() {
  const articles = useArticles()
  const { openConsultationRouter } = useBooking()
  const [filter, setFilter] = useState<Filter>('All Articles')
  const [selected, setSelected] = useState<ExecutiveArticle | null>(null)

  const featured = articles.find((article) => article.featured) ?? articles[0]
  const filtered = useMemo(
    () =>
      filter === 'All Articles'
        ? articles
        : articles.filter((article) => normalizeArticleCategory(article.category) === normalizeArticleCategory(filter)),
    [articles, filter],
  )

  const openArticle = (article: ExecutiveArticle) => {
    setSelected(article)
    const hash = `#${encodeURIComponent(getArticleSlug(article))}`
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}${hash}`)
  }

  const closeArticle = () => {
    setSelected(null)
    if (window.location.hash) {
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}`)
    }
  }

  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.slice(1)
      const article = slug && articles.find((item) => getArticleSlug(item) === slug)
      if (article) setSelected(article)
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [articles])

  useEffect(() => {
    if (!selected) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && closeArticle()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', close)
    }
  }, [selected])

  return (
    <div className="pt-24 pb-12 md:pt-28 md:pb-16">
      <section className="container-x">
        <AuraReveal beat={1} variant="glide-left">
        <div className="max-w-4xl">
          <p className="eyebrow">Executive career intelligence</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.06] sm:text-6xl">
            Articles for leaders building their next mandate.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/70">
            Decision-grade briefings on executive search, board-level positioning, P&amp;L authority, and total compensation strategy.
          </p>
        </div>
        </AuraReveal>

        {featured && (
          <AuraReveal beat={2} variant="glide-right" className="mt-8 md:mt-10">
          <AuraCard className="overflow-hidden rounded-3xl bg-obsidian text-white shadow-[0_35px_90px_-55px_rgba(10,10,10,0.65)]">
          <article>
            <div className="grid lg:grid-cols-[0.72fr_1.15fr_0.78fr]">
              <div className="relative min-h-[280px] overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
                <img src={featured.coverImage} alt="" onError={handleArticleImageError} className="absolute inset-0 h-full w-full object-cover grayscale-[25%] sepia-[12%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/15 to-transparent" />
                <span className="absolute bottom-5 left-5 font-serif text-xs uppercase tracking-[0.22em] text-white/70">Executive Journal</span>
              </div>
              <div className="p-8 sm:p-12">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-verify/15 px-3 py-1.5 text-emerald-verify">
                    <Sparkles size={13} /> Featured lead briefing
                  </span>
                  <span className="text-white/45">{featured.category}</span>
                </div>
                <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">{featured.title}</h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">{featured.summary}</p>
                <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-white/50">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} /> {formatDate(featured.publishedDate)}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock3 size={14} /> {featured.readTime}</span>
                </div>
                <button type="button" onClick={() => openArticle(featured)} className="btn-primary mt-8 bg-white !text-ink hover:bg-white/90">
                  Read the full briefing <ArrowRight size={15} />
                </button>
              </div>
              <div className="border-t border-white/10 bg-white/[0.035] p-8 sm:p-10 lg:border-l lg:border-t-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Key takeaways</p>
                <ul className="mt-6 space-y-5">
                  {featured.takeaways.map((takeaway, index) => (
                    <li key={index} className="flex gap-3 text-sm leading-relaxed text-white/75">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-[10px] font-semibold">{index + 1}</span>
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
          </AuraCard>
          </AuraReveal>
        )}

        <AuraReveal beat={3} variant="glide-left">
        <div className="mt-8 flex flex-wrap gap-2 md:mt-10" aria-label="Filter articles">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`relative z-30 pointer-events-auto rounded-full border px-4 py-2 text-xs font-semibold transition ${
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
              className="group flex min-h-[440px] flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm transition hover:-translate-y-1 hover:border-ink"
            >
              <div className="relative h-52 overflow-hidden border-b border-hairline">
                <img src={article.coverImage} alt="" loading="lazy" onError={handleArticleImageError} className="h-full w-full object-cover grayscale-[20%] sepia-[10%] transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-5 font-serif text-[11px] uppercase tracking-[0.2em] text-white/75">Executive Journal</span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  <span className="text-emerald-verify">{article.category}</span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-charcoal/45"><Clock3 size={12} /> {article.readTime}</span>
                </div>
                <h2 className="mt-5 text-xl font-semibold leading-snug group-hover:underline">{article.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{article.summary}</p>
                <div className="mt-6 border-t border-hairline pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/45">Key takeaways</p>
                  <ul className="mt-3 space-y-2">
                    {article.takeaways.slice(0, 2).map((takeaway, takeawayIndex) => (
                      <li key={takeawayIndex} className="flex gap-2 text-xs leading-relaxed text-charcoal/65">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-verify" /> {takeaway}
                      </li>
                    ))}
                  </ul>
                </div>
                <button type="button" onClick={() => openArticle(article)} className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  Read full article <ArrowRight size={15} />
                </button>
              </div>
            </motion.article>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>

        {filtered.length === 0 && (
          <p className="mt-10 rounded-2xl border border-hairline bg-white p-8 text-sm text-charcoal/60">
            No articles are currently published in this category.
          </p>
        )}

        <AuraReveal beat={0} variant="glide-right">
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-hairline bg-white p-8 sm:flex-row sm:items-center sm:p-10 md:mt-10">
          <div className="max-w-2xl">
            <p className="eyebrow">Private executive consultation</p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Turn the strategy into your next career move.</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
              Book a confidential advisory session to assess your positioning, mandate fit, and executive career priorities.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openConsultationRouter({
              source: 'articles',
              focus: 'Executive career priorities',
              context: 'Assess executive positioning, mandate fit, and next-step priorities.',
            })}
            className="btn-primary shrink-0"
          >
            Book Executive Consultation <ArrowRight size={15} />
          </button>
        </div>
        </AuraReveal>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-reading-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeArticle}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm"
          >
            <motion.article
              initial={{ y: 24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <button type="button" onClick={closeArticle} aria-label="Close article" className="absolute right-5 top-5 z-10 rounded-full border border-white/30 bg-ink/40 p-2 text-white backdrop-blur-sm">
                <X size={17} />
              </button>
              <div className="relative h-64 overflow-hidden rounded-t-2xl">
                <img src={selected.coverImage} alt="" onError={handleArticleImageError} className="h-full w-full object-cover grayscale-[20%] sepia-[10%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <p className="absolute bottom-5 left-7 font-serif text-xs uppercase tracking-[0.22em] text-white/70">Executive Journal</p>
              </div>
              <div className="p-7 sm:p-10">
                <p className="pr-12 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">
                  {selected.category} · {selected.readTime}
                </p>
                <h2 id="article-reading-title" className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{selected.title}</h2>
                <div className="mt-5 flex flex-wrap gap-4 text-xs text-charcoal/45">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} /> {formatDate(selected.publishedDate)}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock3 size={13} /> {selected.readTime}</span>
                </div>
                <p className="mt-6 text-base leading-relaxed text-charcoal/70">{selected.summary}</p>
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
                  closeArticle()
                    openConsultationRouter({
                      source: 'articles',
                      focus: selected.title,
                      context: `Discuss the article recommendations and apply them to the executive mandate: ${selected.title}.`,
                    })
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

export default function ArticlesPage() {
  return <PageShell><SeoHead title="Executive Articles & Briefings | David Executive Career" description="Long-form executive career briefings on search, board positioning, P&L, and compensation." path="/articles" /><ArticlesContent /></PageShell>
}
