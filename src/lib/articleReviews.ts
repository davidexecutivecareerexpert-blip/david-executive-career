import { useEffect, useState } from 'react'
import { getSupabase } from './store'

export interface ArticleReview {
  id: string
  articleId: string
  name: string
  rating: number
  comment: string
  createdAt: string
}

const STORAGE_KEY = 'dec_article_reviews_v1'
const REVIEWS_EVENT = 'dec:article-reviews-updated'

function readReviews(): ArticleReview[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as ArticleReview[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeReviews(reviews: ArticleReview[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews))
  window.dispatchEvent(new Event(REVIEWS_EVENT))
}

export async function loadArticleReviews(): Promise<ArticleReview[]> {
  const supabase = getSupabase()
  if (!supabase) return readReviews()

  try {
    const client = await supabase
    const { data, error } = await client.from('site_content').select('value').eq('key', 'article_reviews').maybeSingle()
    if (error) throw error
    if (Array.isArray(data?.value)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data.value))
      return data.value as ArticleReview[]
    }
  } catch (error) {
    console.error('Unable to load article reviews from Supabase.', error)
  }
  return readReviews()
}

export async function saveArticleReviews(reviews: ArticleReview[]): Promise<void> {
  writeReviews(reviews)
  const supabase = getSupabase()
  if (!supabase) return

  const client = await supabase
  const { error } = await client.from('site_content').upsert({
    key: 'article_reviews',
    value: reviews,
    updated_at: new Date().toISOString(),
  })
  if (error) throw new Error(error.message)
}

export async function addArticleReview(review: Omit<ArticleReview, 'id' | 'createdAt'>): Promise<ArticleReview> {
  const nextReview: ArticleReview = {
    ...review,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  const reviews = await loadArticleReviews()
  await saveArticleReviews([nextReview, ...reviews])
  return nextReview
}

export function useArticleReviews(articleId: string): ArticleReview[] {
  const [reviews, setReviews] = useState<ArticleReview[]>(() =>
    readReviews().filter((review) => review.articleId === articleId),
  )

  useEffect(() => {
    let active = true
    const sync = () => {
      if (active) setReviews(readReviews().filter((review) => review.articleId === articleId))
    }
    const load = async () => {
      const loaded = await loadArticleReviews()
      if (active) setReviews(loaded.filter((review) => review.articleId === articleId))
    }

    window.addEventListener(REVIEWS_EVENT, sync)
    window.addEventListener('storage', sync)
    void load()
    return () => {
      active = false
      window.removeEventListener(REVIEWS_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [articleId])

  return reviews
}
