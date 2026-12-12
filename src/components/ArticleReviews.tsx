import { useState, type FormEvent } from 'react'
import { Loader2, Star } from 'lucide-react'
import { addArticleReview, useArticleReviews } from '../lib/articleReviews'

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date))

export default function ArticleReviews({ articleId }: { articleId: string }) {
  const reviews = useArticleReviews(articleId)
  const [rating, setRating] = useState(5)
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      await addArticleReview({
        articleId,
        name: name.trim(),
        rating,
        comment: comment.trim(),
      })
      setName('')
      setComment('')
      setRating(5)
      setMessage('Thank you. Your review is now visible.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to publish your review.')
    } finally {
      setBusy(false)
    }
  }

  const average = reviews.length
    ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
    : 'New'

  return (
    <section className="mt-10 border-t border-hairline pt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">Candidate reviews</p>
          <h3 className="mt-2 text-2xl font-semibold">How this briefing landed</h3>
        </div>
        <p className="text-sm font-semibold text-charcoal/70">
          {average}{reviews.length > 0 && <span className="text-charcoal/45"> / 5 · {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}</span>}
        </p>
      </div>

      {reviews.length > 0 && (
        <div className="mt-5 space-y-3">
          {reviews.slice(0, 3).map((review) => (
            <article key={review.id} className="rounded-xl border border-hairline bg-alabaster/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">{review.name}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-verify">
                  <Star size={13} fill="currentColor" /> {review.rating}/5
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{review.comment}</p>
              <p className="mt-2 text-[11px] text-charcoal/45">{formatDate(review.createdAt)}</p>
            </article>
          ))}
        </div>
      )}

      <form onSubmit={submit} className="mt-6 rounded-xl border border-hairline bg-white p-5">
        <p className="text-sm font-semibold">Leave a public review</p>
        <div className="mt-4">
          <span className="block text-xs font-semibold text-charcoal/65">Your rating</span>
          <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Article rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={rating === value}
                onClick={() => setRating(value)}
                className="rounded p-1 text-emerald-verify"
                aria-label={`${value} out of 5 stars`}
              >
                <Star size={21} fill={value <= rating ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
        </div>
        <label className="mt-4 block text-xs font-semibold text-charcoal/65">
          Your name
          <input
            required
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-hairline px-3 py-2.5 text-sm outline-none focus:border-ink"
          />
        </label>
        <label className="mt-4 block text-xs font-semibold text-charcoal/65">
          Your review
          <textarea
            required
            minLength={10}
            maxLength={800}
            rows={4}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            className="mt-1.5 w-full resize-y rounded-lg border border-hairline px-3 py-2.5 text-sm outline-none focus:border-ink"
          />
        </label>
        {message && <p role="status" className="mt-3 text-xs font-medium text-charcoal/65">{message}</p>}
        <button type="submit" disabled={busy} className="btn-primary mt-4 disabled:opacity-60">
          {busy ? <><Loader2 size={15} className="animate-spin" /> Publishing review</> : 'Publish Review'}
        </button>
      </form>
    </section>
  )
}
