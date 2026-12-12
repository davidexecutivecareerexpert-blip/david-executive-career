import { useEffect, useState } from 'react'
import { Check, Clock3, FileText, Plus, Save, Trash2 } from 'lucide-react'
import {
  COVER_PRESETS,
  DEFAULT_ARTICLES,
  handleArticleImageError,
  saveArticles,
  useArticlesState,
  type ExecutiveArticle,
} from '../../lib/articlesStore'
import { useSiteSettings } from '../../lib/siteSettings'

const CATEGORIES: ExecutiveArticle['category'][] = [
  'C-Suite Positioning',
  'Executive Search',
  'Board & Compensation',
]

const EMPTY_ARTICLE: ExecutiveArticle = {
  id: '',
  title: '',
  category: 'Executive Search',
  readTime: '6 min read',
  publishedDate: new Date().toISOString().slice(0, 10),
  summary: '',
  takeaways: [''],
  body: '',
  featured: false,
  coverImage: COVER_PRESETS[0].url,
}

const inputClass = 'mt-1.5 w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm outline-none transition focus:border-ink'

export default function ArticlesTab() {
  const { articles, loading: articlesLoading, error: loadError, reload } = useArticlesState()
  const { settings } = useSiteSettings()
  const [selectedId, setSelectedId] = useState<string | null>(DEFAULT_ARTICLES[0].id)
  const [draft, setDraft] = useState<ExecutiveArticle>(DEFAULT_ARTICLES[0])
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [messageIsError, setMessageIsError] = useState(false)

  const clearMessage = () => {
    setMessage('')
    setMessageIsError(false)
  }

  const showError = (text: string) => {
    setMessage(text)
    setMessageIsError(true)
  }

  useEffect(() => {
    if (selectedId && !articles.some((article) => article.id === selectedId)) {
      setSelectedId(articles[0]?.id ?? null)
      setDraft(articles[0] ?? EMPTY_ARTICLE)
    }
  }, [articles, selectedId])

  const selectArticle = (article: ExecutiveArticle) => {
    setSelectedId(article.id)
    setDraft(article)
    clearMessage()
  }

  const startNew = () => {
    setSelectedId(null)
    setDraft({ ...EMPTY_ARTICLE, id: crypto.randomUUID(), takeaways: [''] })
    clearMessage()
  }

  const updateDraft = <K extends keyof ExecutiveArticle>(key: K, value: ExecutiveArticle[K]) =>
    setDraft((current) => ({ ...current, [key]: value }))

  const updateTakeaway = (index: number, value: string) =>
    updateDraft('takeaways', draft.takeaways.map((takeaway, current) => current === index ? value : takeaway))

  const publish = async () => {
    if (articlesLoading || loadError) {
      showError('Wait for the published library to load successfully before saving changes.')
      return
    }
    if (!draft.title.trim() || !draft.summary.trim() || !draft.body.trim()) {
      showError('Title, executive summary, and full body are required.')
      return
    }

    setBusy(true)
    clearMessage()
    try {
      const cleanDraft = {
        ...draft,
        title: draft.title.trim(),
        readTime: draft.readTime.trim(),
        summary: draft.summary.trim(),
        body: draft.body.trim(),
        takeaways: draft.takeaways.map((takeaway) => takeaway.trim()).filter(Boolean),
      }
      const exists = articles.some((article) => article.id === cleanDraft.id)
      const next = exists
        ? articles.map((article) => article.id === cleanDraft.id ? cleanDraft : article)
        : [cleanDraft, ...articles]
      await saveArticles(next)
      setDraft(cleanDraft)
      setSelectedId(cleanDraft.id)
      setMessage(exists ? 'Article updated and published live.' : 'Article published live.')
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Unable to publish this article.')
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    if (!selectedId) return
    if (articlesLoading || loadError) {
      showError('Wait for the published library to load successfully before deleting an article.')
      return
    }
    setBusy(true)
    clearMessage()
    try {
      const next = articles.filter((article) => article.id !== selectedId)
      await saveArticles(next)
      setSelectedId(next[0]?.id ?? null)
      setDraft(next[0] ?? EMPTY_ARTICLE)
      setMessage('Article deleted from the live publication.')
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Unable to delete this article.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Editorial command center</p>
          <h1 className="mt-2 text-3xl font-semibold">Articles Studio</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/65">
            Draft, edit, and publish executive briefings. Changes are reflected across the public site immediately.
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn-primary">
          <Plus size={15} /> New Article
        </button>
      </div>

      {loadError && (
        <div role="alert" className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
          <div>
            <p className="font-semibold">Unable to load the published article library.</p>
            <p className="mt-1">{loadError} The locally cached library is shown, and publishing is paused to protect saved articles.</p>
          </div>
          <button type="button" onClick={reload} className="rounded-full border border-red-300 px-4 py-2 text-xs font-semibold hover:bg-red-100">
            Retry load
          </button>
        </div>
      )}
      {articlesLoading && (
        <p role="status" className="mb-7 rounded-2xl border border-hairline bg-white px-5 py-4 text-sm text-charcoal/65">
          Loading the published article library...
        </p>
      )}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-white px-5 py-4 text-sm shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/50">Automated briefing engine</p>
          <p className="mt-1 font-medium text-ink">
            {settings.autoPublishConfig.enabled
              ? `Active · every ${settings.autoPublishConfig.intervalDays} days · ${settings.autoPublishConfig.focusCategory}`
              : 'Paused'}
          </p>
        </div>
        <div className="text-right text-xs text-charcoal/55">
          <p>
            {settings.autoPublishConfig.lastAutoPublishedAt
              ? `Last published ${new Date(settings.autoPublishConfig.lastAutoPublishedAt).toLocaleString()}`
              : 'No automated briefing published yet'}
          </p>
          <p className="mt-1">
            {settings.autoPublishConfig.enabled
              ? `Next scheduled ${settings.autoPublishConfig.lastAutoPublishedAt
                  ? new Date(
                      new Date(settings.autoPublishConfig.lastAutoPublishedAt).getTime()
                        + settings.autoPublishConfig.intervalDays * 24 * 60 * 60 * 1000,
                    ).toLocaleDateString()
                  : 'now'}`
              : 'Scheduler paused'}
          </p>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(380px,0.82fr)]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-hairline bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/55">Published library</p>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {articles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => selectArticle(article)}
                  className={`min-w-[210px] rounded-xl border p-3 text-left transition ${
                    selectedId === article.id ? 'border-ink bg-ink text-white' : 'border-hairline bg-alabaster text-ink hover:border-charcoal'
                  }`}
                >
                  <span className={`block text-[10px] font-semibold uppercase tracking-wider ${selectedId === article.id ? 'text-white/55' : 'text-charcoal/50'}`}>
                    {article.category}
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold leading-snug">{article.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-hairline bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 border-b border-hairline pb-5">
              <FileText size={18} />
              <h2 className="text-xl font-semibold">Article Editor</h2>
            </div>

            <div className="mt-6 space-y-5">
              <label className="block text-xs font-semibold">
                Title
                <input value={draft.title} onChange={(event) => updateDraft('title', event.target.value)} className={inputClass} />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold">
                  Category
                  <select value={draft.category} onChange={(event) => updateDraft('category', event.target.value as ExecutiveArticle['category'])} className={inputClass}>
                    {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
                  </select>
                </label>
                <label className="block text-xs font-semibold">
                  Read time
                  <input value={draft.readTime} onChange={(event) => updateDraft('readTime', event.target.value)} className={inputClass} />
                </label>
                <label className="block text-xs font-semibold">
                  Published date
                  <input type="date" value={draft.publishedDate} onChange={(event) => updateDraft('publishedDate', event.target.value)} className={inputClass} />
                </label>
                <label className="flex items-center gap-3 rounded-xl border border-hairline px-4 py-3 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(draft.featured)}
                    onChange={(event) => updateDraft('featured', event.target.checked)}
                    className="h-4 w-4 accent-emerald-verify"
                  />
                  Featured briefing
                </label>
              </div>

              <label className="block text-xs font-semibold">
                Executive summary
                <textarea rows={3} value={draft.summary} onChange={(event) => updateDraft('summary', event.target.value)} className={`${inputClass} resize-y`} />
              </label>

              <div>
                <label className="block text-xs font-semibold">
                  Cover image URL
                  <input
                    type="url"
                    value={draft.coverImage ?? ''}
                    onChange={(event) => updateDraft('coverImage', event.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className={inputClass}
                  />
                </label>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {COVER_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => updateDraft('coverImage', preset.url)}
                      className={`overflow-hidden rounded-xl border text-left transition ${
                        draft.coverImage === preset.url ? 'border-emerald-verify ring-2 ring-emerald-verify/15' : 'border-hairline hover:border-ink'
                      }`}
                    >
                      <img src={preset.url} alt="" onError={handleArticleImageError} className="h-16 w-full object-cover grayscale-[20%] sepia-[10%]" />
                      <span className="block px-2 py-2 text-[10px] font-semibold leading-tight text-charcoal">{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">Key takeaways</span>
                  <button
                    type="button"
                    onClick={() => updateDraft('takeaways', [...draft.takeaways, ''])}
                    className="text-xs font-semibold text-emerald-verify"
                  >
                    + Add takeaway
                  </button>
                </div>
                <div className="mt-2 space-y-2">
                  {draft.takeaways.map((takeaway, index) => (
                    <div key={index} className="flex gap-2">
                      <input value={takeaway} onChange={(event) => updateTakeaway(index, event.target.value)} className={inputClass.replace('mt-1.5 ', '')} />
                      {draft.takeaways.length > 1 && (
                        <button
                          type="button"
                          onClick={() => updateDraft('takeaways', draft.takeaways.filter((_, current) => current !== index))}
                          aria-label={`Remove takeaway ${index + 1}`}
                          className="rounded-xl border border-hairline px-3 text-charcoal/60 hover:border-red-300 hover:text-red-600"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <label className="block text-xs font-semibold">
                Full multi-paragraph body
                <textarea rows={14} value={draft.body} onChange={(event) => updateDraft('body', event.target.value)} className={`${inputClass} resize-y leading-relaxed`} />
                <span className="mt-1 block text-[11px] font-normal text-charcoal/50">Separate paragraphs with a blank line.</span>
              </label>

              {message && (
                <p
                  role={messageIsError ? 'alert' : 'status'}
                  className={`rounded-xl px-4 py-3 text-sm ${messageIsError ? 'border border-red-200 bg-red-50 text-red-800' : 'bg-alabaster text-charcoal/75'}`}
                >
                  {message}
                </p>
              )}

              <div className="flex flex-wrap gap-3 border-t border-hairline pt-5">
                <button type="button" disabled={busy || articlesLoading || Boolean(loadError)} onClick={() => void publish()} className="btn-primary disabled:opacity-60">
                  <Save size={15} /> {articlesLoading ? 'Loading library' : selectedId ? 'Update & Publish' : 'Publish Article'}
                </button>
                {selectedId && (
                  <button type="button" disabled={busy || articlesLoading || Boolean(loadError)} onClick={() => void remove()} className="inline-flex items-center gap-2 rounded-full border border-red-200 px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60">
                    <Trash2 size={15} /> Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <aside className="xl:sticky xl:top-6 xl:self-start">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/55">Live editorial preview</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-verify"><span className="h-1.5 w-1.5 rounded-full bg-emerald-verify" /> Live</span>
          </div>
          <article className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-[0_30px_80px_-45px_rgba(10,10,10,0.5)]">
            <div className="relative h-52 overflow-hidden bg-obsidian">
              {draft.coverImage && <img src={draft.coverImage} alt="" onError={handleArticleImageError} className="h-full w-full object-cover grayscale-[20%] sepia-[10%]" />}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <span className="absolute bottom-4 left-7 font-serif text-[11px] uppercase tracking-[0.22em] text-white/70">Executive Journal</span>
            </div>
            <div className="border-b border-hairline bg-obsidian px-7 py-6 text-white">
              <div className="flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                <span className="text-emerald-verify">{draft.category || 'Category'}</span>
                <span className="inline-flex items-center gap-1"><Clock3 size={12} /> {draft.readTime || 'Read time'}</span>
              </div>
              <h2 className="mt-4 text-3xl font-semibold leading-tight">{draft.title || 'Your executive briefing title'}</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65">{draft.summary || 'Your executive summary appears here as you type.'}</p>
            </div>
            <div className="px-7 py-7">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/45">
                <Check size={13} className="text-emerald-verify" /> {draft.publishedDate || 'Publication date'}
                {draft.featured && <span className="ml-auto rounded-full bg-emerald-verify/10 px-2 py-1 text-emerald-verify">Featured</span>}
              </div>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-charcoal/80">
                {draft.body ? draft.body.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p className="text-charcoal/40">The full article will render here paragraph by paragraph.</p>}
              </div>
              {draft.takeaways.some(Boolean) && (
                <div className="mt-7 rounded-xl border border-emerald-verify/20 bg-emerald-verify/[0.045] p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Key takeaways</p>
                  <ul className="mt-3 space-y-2">
                    {draft.takeaways.filter(Boolean).map((takeaway, index) => (
                      <li key={index} className="flex gap-2 text-sm leading-relaxed"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-verify" />{takeaway}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        </aside>
      </div>
    </div>
  )
}
