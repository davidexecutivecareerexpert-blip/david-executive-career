import { useEffect, useState, type SyntheticEvent } from 'react'
import { getSupabase } from './store'

export interface ExecutiveArticle {
  id: string
  title: string
  category: 'C-Suite Positioning' | 'Executive Search' | 'Board & Compensation'
  readTime: string
  publishedDate: string
  summary: string
  takeaways: string[]
  body: string
  featured?: boolean
  coverImage?: string
}

export const ARTICLES_STORAGE_KEY = 'dec_articles_v1'
const ARTICLES_EVENT = 'dec:articles-updated'

export const COVER_PRESETS = [
  {
    label: 'Boardroom Architecture',
    url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
  },
  {
    label: 'Global Financial Skyline',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
  },
  {
    label: 'Executive Desk & Fountain Pen',
    url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85',
  },
  {
    label: 'Private Aviation & Mobility',
    url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85',
  },
] as const

const DEFAULT_COVER = COVER_PRESETS[0].url
export const ARTICLE_FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1400 900'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='1' y2='1'%3E%3Cstop stop-color='%23e9e2d5'/%3E%3Cstop offset='1' stop-color='%23cbbda8'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1400' height='900' fill='url(%23g)'/%3E%3Cg fill='none' stroke='%23706560' stroke-width='4' opacity='.45'%3E%3Cpath d='M120 760V250l580-120 580 120v510'/%3E%3Cpath d='M220 760V300l480-100 480 100v460M320 760V350l380-80 380 80v410'/%3E%3Cpath d='M490 760V430h340v330M540 430v330M780 430v330'/%3E%3C/g%3E%3C/svg%3E"

export const handleArticleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
  const image = event.currentTarget
  if (image.src !== ARTICLE_FALLBACK_IMAGE) image.src = ARTICLE_FALLBACK_IMAGE
}

const ARTICLE_COVER_LIBRARY = [
  'https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1529119513315-c7c361862fc7?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1497366412874-3415097e2a5?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1521783593447-3a6c4d03b4d3?auto=format&fit=crop&w=1400&q=85',
] as const

const stableIndex = (value: string) =>
  [...value].reduce((hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0, 0)

const normalizeArticleCovers = (articles: ExecutiveArticle[]): ExecutiveArticle[] => {
  const used = new Set<string>()
  return articles.map((article) => {
    let coverImage = article.coverImage
    if (!coverImage || used.has(coverImage)) {
      const start = stableIndex(article.id) % ARTICLE_COVER_LIBRARY.length
      const availableOffset = ARTICLE_COVER_LIBRARY.findIndex((_, index) =>
        !used.has(ARTICLE_COVER_LIBRARY[(start + index) % ARTICLE_COVER_LIBRARY.length]),
      )
      coverImage = availableOffset >= 0
        ? ARTICLE_COVER_LIBRARY[(start + availableOffset) % ARTICLE_COVER_LIBRARY.length]
        : DEFAULT_COVER
    }
    used.add(coverImage)
    return { ...article, coverImage }
  })
}

export const DEFAULT_ARTICLES: ExecutiveArticle[] = [
  {
    id: 'executive-search-12-second-screen',
    title: 'How Retained Executive Search Partners Screen C-Suite Resumes in 12 Seconds',
    category: 'Executive Search',
    readTime: '7 min read',
    publishedDate: '2026-11-18',
    summary:
      'The first scan is a rapid test of mandate fit, enterprise scope, and whether your track record can solve the board’s immediate problem.',
    takeaways: [
      'Lead with mandate fit, enterprise scope, and measurable value.',
      'Translate responsibilities into board-relevant outcomes.',
      'Use search terminology without sacrificing human clarity.',
    ],
    body:
      'Retained search partners begin with a high-speed relevance test, not a traditional resume review. In roughly twelve seconds, they are asking whether the candidate has operated at the required enterprise level, navigated comparable complexity, and delivered outcomes that map directly to the mandate.\n\nThe strongest executive dossiers foreground scope before chronology. The opening profile should make the reader understand the size of the operation, the capital and P&L authority held, the stakeholder environment, and the nature of the transformation delivered. A generic summary of “strategic leadership” does not answer any of those questions.\n\nSearch consultants also look for evidence that the candidate can move from strategy to execution without losing organizational credibility. A powerful achievement names the commercial constraint, the leadership action, and the measured outcome—then connects that outcome to enterprise value.\n\nFinally, the document must make the candidate easy to classify. Clear sector language, operating-model vocabulary, and precise executive taxonomy help a partner place the leader inside the search architecture. Precision creates confidence; ambiguity creates friction.',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'vp-to-cxo-p-and-l-governance',
    title: 'Structuring P&L Impact & Board Governance for VP-to-CXO Transitions',
    category: 'C-Suite Positioning',
    readTime: '8 min read',
    publishedDate: '2026-11-24',
    summary:
      'CXO positioning requires a deliberate shift from functional excellence to enterprise stewardship, capital allocation, governance, and board-level decision architecture.',
    takeaways: [
      'Frame P&L ownership around capital, margin, and strategic choices.',
      'Show governance through decisions, not decorative committee labels.',
      'Build a progression arc that proves readiness for enterprise authority.',
    ],
    body:
      'A VP resume often succeeds because it proves functional depth. A CXO dossier must prove broader judgment: how the leader allocates capital, manages enterprise risk, aligns stakeholders, and turns a portfolio of choices into durable shareholder or stakeholder value.\n\nP&L framing should therefore move beyond revenue and cost. State the size of the portfolio, the economic model, the margin or cash-flow levers, and the decision rights you held. Then show how you changed the trajectory—not merely how you monitored it.\n\nBoard governance is equally important. Cite the committees, investment decisions, risk conversations, and strategic trade-offs in which you participated. Avoid invented board language; instead, demonstrate the level of transparency, accountability, and foresight expected of an enterprise leader.\n\nThe most credible VP-to-CXO narrative makes the step-up visible. It links operational mastery to enterprise outcomes, establishes a clear leadership philosophy, and shows that the candidate already behaves at the next level before the title arrives.',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'executive-compensation-leverage',
    title: 'The Executive Compensation Architecture: Turning Positioning into Total-Reward Leverage',
    category: 'Board & Compensation',
    readTime: '9 min read',
    publishedDate: '2026-12-02',
    summary:
      'The strongest compensation discussions begin long before an offer: they are built through scope, scarcity, strategic value, and a defensible view of the mandate’s economic impact.',
    takeaways: [
      'Position the full mandate economics before discussing package mechanics.',
      'Separate base, incentive, equity, and sign-on into a coherent value story.',
      'Use market evidence and enterprise impact to establish negotiating authority.',
    ],
    body:
      'Executive compensation is not a single-number conversation. It is a portfolio of base pay, annual incentive, long-term equity, sign-on value, benefits, and the risk-adjusted economics of the mandate itself. Leaders who negotiate one component in isolation often leave material value unaddressed.\n\nThe foundation of leverage is a credible position statement. A board or hiring committee must understand the scale of the operation, the complexity of the transformation, the scarcity of the required capability, and the financial upside attached to the role. When that case is explicit, the compensation discussion becomes a question of market-aligned value rather than preference.\n\nBase salary establishes continuity. Bonus architecture should reflect the outcomes the executive is expected to influence. Equity aligns the leader with enterprise value creation, while sign-on economics can address forfeited awards or transition risk. Each element requires a distinct rationale and an understanding of its vesting, performance, and retention implications.\n\nA disciplined negotiation preserves relationships while protecting total value. It defines priorities, uses comparable evidence, tests the full package, and keeps the conversation anchored to the mandate—not to personality or past compensation.',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1529119513315-c7c361862fc7?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'executive-brand-architecture',
    title: 'Executive Brand Architecture: Building a Leadership Proposition That Travels',
    category: 'C-Suite Positioning',
    readTime: '7 min read',
    publishedDate: '2026-12-05',
    summary:
      'A credible executive brand is not a collection of adjectives. It is a clear, repeatable proposition connecting leadership capability to enterprise value.',
    takeaways: [
      'Define one leadership proposition before expanding your narrative.',
      'Use evidence to prove the proposition across every executive channel.',
      'Keep the story specific enough to be remembered and broad enough to travel.',
    ],
    body:
      'Executive brand architecture begins with a difficult question: what should a board, search partner, or investor understand about your leadership before reading the detail? The answer must be sharper than “strategic,” “results-oriented,” or “transformational.” It should identify the value you create and the conditions in which you create it.\n\nA strong proposition connects a leadership capability to a commercial outcome. A global P&L leader may be known for building operating discipline across high-growth markets. A technology executive may be recognized for translating innovation into scalable revenue. The distinction is not the title; it is the repeatable pattern of judgment and impact.\n\nEvery channel must reinforce that proposition. The executive summary, LinkedIn profile, pitch letter, board biography, and interview narrative should use the same organizing idea while adapting the level of detail. Consistency creates recall; contradiction creates doubt.\n\nThe best executive brands remain credible because they are evidence-led. Each claim is supported by scope, decisions, outcomes, and a clear account of leadership behavior. A memorable brand is therefore not self-promotion. It is a disciplined interpretation of a proven record.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'retained-search-psychology',
    title: 'Retained Search Partner Psychology: How Shortlists Are Really Built',
    category: 'Executive Search',
    readTime: '8 min read',
    publishedDate: '2026-12-07',
    summary:
      'Search partners build shortlists by reducing perceived risk, clarifying mandate fit, and identifying leaders whose narratives survive committee scrutiny.',
    takeaways: [
      'Make mandate relevance obvious within the opening profile.',
      'Reduce perceived risk with precise scope and outcomes.',
      'Build a narrative that can be defended by the search partner.',
    ],
    body:
      'A retained search partner is managing risk on behalf of a board or executive committee. Every candidate introduced into the process must make that risk easier to understand and easier to defend. The shortlist is therefore shaped by confidence, not by volume of information.\n\nThe partner first asks whether the candidate has operated in a comparable environment. Sector, scale, geography, operating model, and stakeholder complexity are all part of that initial calibration. A strong dossier makes the answer visible without forcing the reader to infer it.\n\nThe second question is whether the candidate’s achievements are specific enough to support a recommendation. The strongest evidence connects a commercial constraint, a leadership decision, the execution path, and a measurable result. It gives the partner language that can survive a committee discussion.\n\nFinally, the candidate must be differentiated without becoming difficult to classify. Precise executive taxonomy, a coherent career arc, and disciplined evidence create both distinction and clarity. That combination is what turns an interesting leader into a credible shortlist candidate.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'board-compensation-equity',
    title: 'Board-Level Equity Design: Aligning Incentive with Long-Term Enterprise Value',
    category: 'Board & Compensation',
    readTime: '9 min read',
    publishedDate: '2026-12-09',
    summary:
      'Executive equity should be assessed through ownership, vesting, performance, dilution, liquidity, and the time required to create durable value.',
    takeaways: [
      'Evaluate the economics behind the grant, not the headline number.',
      'Align vesting with the true value-creation horizon.',
      'Assess dilution, liquidity, and performance conditions together.',
    ],
    body:
      'Executive equity is often discussed by headline grant size, yet the real value depends on a more precise set of conditions. Ownership, vesting, performance thresholds, dilution, liquidity, and the enterprise value-creation horizon determine whether the award is economically meaningful.\n\nThe first discipline is to understand the instrument. Options, restricted shares, performance units, and long-term incentive plans carry different risk profiles and reward different definitions of success. A leader should know what must happen for the award to create value and when that value can be realized.\n\nThe second discipline is alignment. A mandate that requires a multi-year transformation should not be evaluated with a short-term incentive horizon. Conversely, a role centered on integration or stabilization may require a different balance of near-term and long-term reward.\n\nThe final test is total economics. Grant size matters, but it must be considered alongside dilution, vesting, retention, and the likelihood of a liquidity event. A well-designed plan protects the executive’s interest while reinforcing the board’s expectation of durable enterprise value.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1521783593447-3a6c4d03b4d3?auto=format&fit=crop&w=1400&q=85',
  },
]

function readLocalArticles(): ExecutiveArticle[] {
  try {
    const raw = localStorage.getItem(ARTICLES_STORAGE_KEY)
    if (!raw) return DEFAULT_ARTICLES
    const parsed = JSON.parse(raw) as ExecutiveArticle[]
    return Array.isArray(parsed) ? normalizeArticleCovers(parsed) : DEFAULT_ARTICLES
  } catch {
    return DEFAULT_ARTICLES
  }
}

function writeLocalArticles(articles: ExecutiveArticle[]) {
  localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles))
  window.dispatchEvent(new Event(ARTICLES_EVENT))
}

export async function loadArticles(): Promise<ExecutiveArticle[]> {
  const supabase = getSupabase()
  if (!supabase) return readLocalArticles()

  try {
    const client = await supabase
    const { data, error } = await client.from('site_content').select('value').eq('key', 'articles').maybeSingle()
    if (error) throw error
    const articles = data?.value as ExecutiveArticle[] | undefined
    if (Array.isArray(articles)) {
      localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles))
      return normalizeArticleCovers(articles)
    }
  } catch (error) {
    console.error('Unable to load published articles from Supabase.', error)
  }
  return readLocalArticles()
}

export async function saveArticles(articles: ExecutiveArticle[]): Promise<void> {
  const normalized = normalizeArticleCovers(articles)
  writeLocalArticles(normalized)
  const supabase = getSupabase()
  if (!supabase) return

  const client = await supabase
  const { error } = await client.from('site_content').upsert({
    key: 'articles',
    value: normalized,
    updated_at: new Date().toISOString(),
  })
  if (error) throw new Error(error.message)
}

export function useArticles(): ExecutiveArticle[] {
  const [articles, setArticles] = useState<ExecutiveArticle[]>(readLocalArticles)

  useEffect(() => {
    let active = true
    const sync = () => setArticles(readLocalArticles())
    const load = async () => {
      const loaded = await loadArticles()
      if (active) setArticles(loaded)
    }

    window.addEventListener(ARTICLES_EVENT, sync)
    window.addEventListener('storage', sync)
    void load()
    return () => {
      active = false
      window.removeEventListener(ARTICLES_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  return articles
}
