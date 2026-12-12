import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from 'react'
import { getSupabase } from './store'

export interface ExecutiveArticle {
  id: string
  title: string
  category: string
  readTime: string
  publishedDate: string
  summary: string
  takeaways: string[]
  body: string
  featured?: boolean
  coverImage?: string
  status?: string
  is_published?: boolean | string
  publishedAt?: string
  published_at?: string
  published_date?: string
  read_time?: string
  cover_image?: string
  createdAt?: string
  created_at?: string
  updatedAt?: string
  updated_at?: string
  slug?: string
  metaDescription?: string
  meta_description?: string
  section?: string
  hub?: string
}

export type ArticleStatus = 'draft' | 'published'

export const ARTICLES_STORAGE_KEY = 'dec_articles_v1'
const ARTICLES_EVENT = 'dec:articles-updated'
const ARTICLE_CATEGORIES = {
  csuitepositioning: 'C-Suite Positioning',
  executivesearch: 'Executive Search',
  boardandcompensation: 'Board & Compensation',
  boardcompensation: 'Board & Compensation',
} as const

const categoryKey = (value: string) =>
  value.trim().toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '')

export function normalizeArticleCategory(value: string): string {
  const trimmed = value.trim()
  return ARTICLE_CATEGORIES[categoryKey(trimmed) as keyof typeof ARTICLE_CATEGORIES] ?? (trimmed || 'Executive Search')
}

export function normalizeArticleStatus(article: Pick<ExecutiveArticle, 'status' | 'is_published'>): ArticleStatus {
  const status = typeof article.status === 'string' ? article.status.trim().toLowerCase() : ''
  if (['draft', 'unpublished', 'false', '0'].includes(status)) return 'draft'
  if (['published', 'true', '1'].includes(status)) return 'published'

  const publishedFlag = article.is_published
  if (publishedFlag === true || (typeof publishedFlag === 'string' && ['true', 'published', '1', 'yes'].includes(publishedFlag.trim().toLowerCase()))) {
    return 'published'
  }
  if (publishedFlag === false || (typeof publishedFlag === 'string' && ['false', 'draft', '0', 'no'].includes(publishedFlag.trim().toLowerCase()))) {
    return 'draft'
  }
  return 'published'
}

export function slugifyArticleTitle(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'executive-briefing'
}

export function getArticleSlug(article: Pick<ExecutiveArticle, 'slug' | 'title'>): string {
  return slugifyArticleTitle(article.slug?.trim() || article.title)
}

export function getArticleShareUrl(article: Pick<ExecutiveArticle, 'slug' | 'title'>): string {
  const path = `/articles#${encodeURIComponent(getArticleSlug(article))}`
  return typeof window === 'undefined' ? path : `${window.location.origin}${path}`
}

function normalizeArticle(article: ExecutiveArticle): ExecutiveArticle {
  const status = normalizeArticleStatus(article)
  const dateValue = article.publishedDate
    || article.published_date
    || article.publishedAt
    || article.published_at
    || article.createdAt
    || article.created_at
  const publishedDate = dateValue?.slice(0, 10) || new Date().toISOString().slice(0, 10)
  return {
    ...article,
    id: article.id || slugifyArticleTitle(article.title),
    category: normalizeArticleCategory(article.category || article.section || article.hub || ''),
    readTime: article.readTime || article.read_time || '6 min read',
    publishedDate,
    status,
    is_published: status === 'published',
    coverImage: article.coverImage || article.cover_image,
    publishedAt: article.publishedAt || article.published_at,
    createdAt: article.createdAt || article.created_at,
    updatedAt: article.updatedAt || article.updated_at,
    slug: getArticleSlug(article),
    metaDescription: article.metaDescription?.trim() || article.meta_description?.trim() || article.summary,
  }
}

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
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=85',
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
      'Retained search partners begin with a high-speed relevance test, not a traditional resume review. In roughly twelve seconds, they are asking whether the candidate has operated at the required enterprise level, navigated comparable complexity, and delivered outcomes that map directly to the mandate.\n\nThe strongest executive dossiers foreground scope before chronology. The opening profile should make the reader understand the size of the operation, the capital and P&L authority held, the stakeholder environment, and the nature of the transformation delivered. A generic summary of “strategic leadership” does not answer any of those questions.\n\nSearch consultants also look for evidence that the candidate can move from strategy to execution without losing organizational credibility. A powerful achievement names the commercial constraint, the leadership action, and the measured outcome, then connects that outcome to enterprise value.\n\nFinally, the document must make the candidate easy to classify. Clear sector language, operating-model vocabulary, and precise executive taxonomy help a partner place the leader inside the search architecture. Precision creates confidence; ambiguity creates friction.',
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
      'A VP resume often succeeds because it proves functional depth. A CXO dossier must prove broader judgment: how the leader allocates capital, manages enterprise risk, aligns stakeholders, and turns a portfolio of choices into durable shareholder or stakeholder value.\n\nP&L framing should therefore move beyond revenue and cost. State the size of the portfolio, the economic model, the margin or cash-flow levers, and the decision rights you held. Then show how you changed the trajectory, not merely how you monitored it.\n\nBoard governance is equally important. Cite the committees, investment decisions, risk conversations, and strategic trade-offs in which you participated. Avoid invented board language; instead, demonstrate the level of transparency, accountability, and foresight expected of an enterprise leader.\n\nThe most credible VP-to-CXO narrative makes the step-up visible. It links operational mastery to enterprise outcomes, establishes a clear leadership philosophy, and shows that the candidate already behaves at the next level before the title arrives.',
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
      'Executive compensation is not a single-number conversation. It is a portfolio of base pay, annual incentive, long-term equity, sign-on value, benefits, and the risk-adjusted economics of the mandate itself. Leaders who negotiate one component in isolation often leave material value unaddressed.\n\nThe foundation of leverage is a credible position statement. A board or hiring committee must understand the scale of the operation, the complexity of the transformation, the scarcity of the required capability, and the financial upside attached to the role. When that case is explicit, the compensation discussion becomes a question of market-aligned value rather than preference.\n\nBase salary establishes continuity. Bonus architecture should reflect the outcomes the executive is expected to influence. Equity aligns the leader with enterprise value creation, while sign-on economics can address forfeited awards or transition risk. Each element requires a distinct rationale and an understanding of its vesting, performance, and retention implications.\n\nA disciplined negotiation preserves relationships while protecting total value. It defines priorities, uses comparable evidence, tests the full package, and keeps the conversation anchored to the mandate, not to personality or past compensation.',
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
  {
    id: 'boardroom-executive-judgment',
    title: 'Boardroom Governance: How Directors Read Executive Judgment',
    category: 'C-Suite Positioning',
    readTime: '8 min read',
    publishedDate: '2026-12-11',
    summary:
      'Directors assess judgment through the quality of decisions, the clarity of risk ownership, and the discipline of enterprise stewardship.',
    takeaways: [
      'Show the decision, not merely the committee attendance.',
      'Make risk ownership and trade-offs explicit.',
      'Connect governance behavior to durable enterprise value.',
    ],
    body:
      'Boardroom credibility is not established by listing committee memberships. Directors look for evidence that an executive can frame consequential choices, distinguish signal from noise, and make trade-offs with an honest account of risk.\n\nA credible governance narrative names the decision context, the alternatives considered, the assumptions that mattered, and the outcome. It shows how the leader prepared the board, surfaced uncertainty, and retained accountability after the decision was made.\n\nThe strongest executives also demonstrate restraint. They do not present every issue as a crisis or every result as a triumph. They communicate enough context for directors to act, explain the downside without exaggeration, and make clear what they learned when conditions changed.\n\nThis is the standard of judgment that boards remember. It is not a language of titles or governance theory; it is evidence of how a leader protects long-term value while acting decisively in the present.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'executive-first-100-days',
    title: 'The Executive First 100 Days: Establishing Authority Without Overreach',
    category: 'C-Suite Positioning',
    readTime: '9 min read',
    publishedDate: '2026-12-12',
    summary:
      'The opening phase of a mandate should establish fact-based authority, clarify priorities, and build trust without mistaking speed for judgment.',
    takeaways: [
      'Earn decision rights through facts and early alignment.',
      'Separate urgent stabilization from long-term transformation.',
      'Build a coalition that can carry the agenda after the first 100 days.',
    ],
    body:
      'The first 100 days of an executive mandate are often treated as a performance of speed. The more durable objective is to establish authority: the right to make consequential decisions because the leader has created clarity, earned trust, and understood the enterprise deeply enough to act.\n\nThe opening phase should begin with a disciplined fact base. Leaders need to understand the economics, operating model, talent, stakeholder expectations, and hidden risks before committing the organization to a broad transformation. Early listening is not passivity; it is the foundation of credible action.\n\nPriorities then need to be separated by horizon. Some issues require immediate stabilization, others need deliberate design, and others should remain open until evidence is stronger. This distinction prevents an executive from confusing activity with progress.\n\nThe final measure is institutionalization. A leader who relies on personal energy alone has not established authority. The agenda must be translated into decision rights, accountability, and a coalition that can sustain execution after the initial period.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'search-ready-executive-linkedin',
    title: 'Search-Ready LinkedIn: Translating Executive Proof into Market Visibility',
    category: 'Executive Search',
    readTime: '7 min read',
    publishedDate: '2026-12-13',
    summary:
      'A high-performing executive profile translates scope, evidence, and leadership taxonomy into a searchable narrative that recruiters can understand quickly.',
    takeaways: [
      'Use the headline to define mandate relevance.',
      'Translate achievements into search-ready evidence.',
      'Keep every channel aligned with one leadership proposition.',
    ],
    body:
      'Executive visibility depends on whether a profile makes a leader easy to classify and easy to remember. A LinkedIn headline that only repeats a title offers little help to a retained search partner. It should identify the arena of leadership, the scale of responsibility, and the value the executive is known for creating.\n\nThe profile should then move from taxonomy to evidence. Selected achievements must show enterprise scope, commercial outcomes, and the operating context in which the leader succeeded. This gives recruiters a concise basis for comparing the candidate with a mandate.\n\nConsistency is equally important. The executive summary, LinkedIn narrative, resume, and outreach message should reinforce the same leadership proposition. When they diverge, the market receives a fragmented picture and the candidate becomes harder to position.\n\nThe goal is not to maximize keywords or create a louder profile. It is to make a credible record searchable, understandable, and memorable to the people who shape executive shortlists.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'bonus-architecture-enterprise-outcomes',
    title: 'Bonus Architecture: Designing Incentives Around Enterprise Outcomes',
    category: 'Board & Compensation',
    readTime: '8 min read',
    publishedDate: '2026-12-14',
    summary:
      'A credible annual incentive plan connects controllable decisions, transparent measures, and meaningful outcomes without rewarding activity alone.',
    takeaways: [
      'Select measures the executive can influence.',
      'Balance financial, strategic, and risk outcomes.',
      'Define thresholds and discretion before the year begins.',
    ],
    body:
      'Annual incentive plans are often built from a list of measures rather than a clear theory of performance. The board should ask whether the plan directs executive attention toward the outcomes that matter and whether the leader has sufficient influence over those outcomes.\n\nA strong architecture balances financial performance, strategic execution, risk, and leadership capability. It avoids so many measures that accountability disappears, yet it also resists a single metric that can encourage narrow behavior.\n\nThresholds, targets, and maximum outcomes should be defined before the cycle begins. The plan must explain how performance is assessed, where discretion may apply, and how risk adjustments protect long-term value from short-term optimization.\n\nThe executive’s role is to understand the economics of the plan and to negotiate terms that are both ambitious and credible. A well-designed bonus does not merely reward effort; it aligns decisions with the enterprise’s most important value-creation priorities.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'executive-career-portfolio',
    title: 'The Executive Career Portfolio: Building a Coherent Arc Across Mandates',
    category: 'C-Suite Positioning',
    readTime: '8 min read',
    publishedDate: '2026-12-15',
    summary:
      'A powerful executive portfolio shows increasing scope, complexity, authority, and impact rather than a sequence of unrelated titles.',
    takeaways: [
      'Define the progression arc behind the chronology.',
      'Show how each mandate increased enterprise scope.',
      'Connect leadership growth to measurable commercial outcomes.',
    ],
    body:
      'Executives are often asked to describe a career chronology when the market is actually evaluating a portfolio. The distinction matters. A portfolio reveals how scope, complexity, authority, and impact have developed across mandates.\n\nEach role should therefore be understood as a step in a deliberate arc. One mandate may establish functional mastery; the next may add P&L authority; another may extend leadership across markets or through a major transformation. The narrative should make that progression visible.\n\nThe evidence must also remain comparable. Revenue, margin, capital, workforce scale, risk, and transformation outcomes allow a committee to understand how each role increased the leader’s enterprise contribution.\n\nA coherent career portfolio does not erase setbacks or complexity. It explains how the executive learned, adapted, and carried accountability into the next mandate. That continuity is what turns a sequence of roles into a credible leadership trajectory.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'board-biography-governance-credibility',
    title: 'The Board Biography: Turning a Leadership Record into Governance Credibility',
    category: 'Board & Compensation',
    readTime: '7 min read',
    publishedDate: '2026-12-16',
    summary:
      'A board biography should establish fiduciary relevance, governance maturity, and the specific value a leader can bring to a board agenda.',
    takeaways: [
      'Lead with governance relevance, not career chronology.',
      'Connect experience to board priorities and oversight.',
      'Use concise evidence to establish independent judgment.',
    ],
    body:
      'A board biography is not a shortened executive resume. It is a focused statement of governance relevance: how the leader’s experience, judgment, and enterprise perspective can strengthen a board’s oversight and decision-making.\n\nThe opening should identify the most relevant capabilities, including capital allocation, risk, technology, international growth, transformation, talent, and regulated complexity, then connect them to the priorities of the board. The reader should understand the value of the appointment before encountering a detailed chronology.\n\nEvidence must remain concise. Board appointments are strengthened by clear examples of consequential decisions, fiduciary exposure, stakeholder accountability, and the ability to challenge constructively. Generic claims about leadership are not sufficient.\n\nThe strongest biographies are specific, restrained, and credible. They make the candidate easier to assess while preserving the authority of the wider executive record.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=85',
  },
]

const mergeArticleLibrary = (stored: ExecutiveArticle[]): ExecutiveArticle[] => {
  const defaultsById = new Map(DEFAULT_ARTICLES.map((article) => [article.id, article]))
  return stored.map((article) => normalizeArticle({
    ...defaultsById.get(article.id),
    ...article,
  }))
}

function isExecutiveArticle(value: unknown): value is ExecutiveArticle {
  if (!value || typeof value !== 'object') return false
  const article = value as Partial<ExecutiveArticle>
  return (typeof article.id === 'string' || typeof article.slug === 'string')
    && typeof article.title === 'string'
    && (typeof article.category === 'string' || typeof article.section === 'string' || typeof article.hub === 'string')
    && (typeof article.readTime === 'string' || typeof article.read_time === 'string')
    && (typeof article.publishedDate === 'string' || typeof article.published_date === 'string' || typeof article.publishedAt === 'string' || typeof article.published_at === 'string')
    && typeof article.summary === 'string'
    && Array.isArray(article.takeaways)
    && article.takeaways.every((takeaway) => typeof takeaway === 'string')
    && typeof article.body === 'string'
    && (article.coverImage === undefined || typeof article.coverImage === 'string')
    && (article.cover_image === undefined || typeof article.cover_image === 'string')
    && (article.featured === undefined || typeof article.featured === 'boolean')
    && (article.status === undefined || typeof article.status === 'string')
    && (article.is_published === undefined || typeof article.is_published === 'boolean' || typeof article.is_published === 'string')
    && (article.publishedAt === undefined || typeof article.publishedAt === 'string')
    && (article.published_at === undefined || typeof article.published_at === 'string')
    && (article.published_date === undefined || typeof article.published_date === 'string')
    && (article.createdAt === undefined || typeof article.createdAt === 'string')
    && (article.created_at === undefined || typeof article.created_at === 'string')
    && (article.updatedAt === undefined || typeof article.updatedAt === 'string')
    && (article.updated_at === undefined || typeof article.updated_at === 'string')
    && (article.slug === undefined || typeof article.slug === 'string')
    && (article.metaDescription === undefined || typeof article.metaDescription === 'string')
    && (article.meta_description === undefined || typeof article.meta_description === 'string')
    && (article.section === undefined || typeof article.section === 'string')
    && (article.hub === undefined || typeof article.hub === 'string')
}

function articleArray(value: unknown): unknown[] | null {
  if (Array.isArray(value)) return value
  if (value && typeof value === 'object' && 'articles' in value) {
    const articles = (value as { articles?: unknown }).articles
    return Array.isArray(articles) ? articles : null
  }
  return null
}

function readLocalArticles(): ExecutiveArticle[] {
  try {
    const raw = localStorage.getItem(ARTICLES_STORAGE_KEY)
    if (!raw) return DEFAULT_ARTICLES
    const parsed = articleArray(JSON.parse(raw))
    return parsed && parsed.every(isExecutiveArticle)
      ? normalizeArticleCovers(mergeArticleLibrary(parsed))
      : DEFAULT_ARTICLES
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

  const client = await supabase
  const { data, error } = await client.from('site_content').select('value').eq('key', 'articles').maybeSingle()
  if (error) throw new Error(`Unable to load published articles from Supabase: ${error.message}`)
  if (data?.value === null || data?.value === undefined) return DEFAULT_ARTICLES
  const storedArticles = articleArray(data.value)
  if (!storedArticles || !storedArticles.every(isExecutiveArticle)) {
    throw new Error('The public.site_content row for key "articles" does not contain a valid article list.')
  }
  return normalizeArticleCovers(mergeArticleLibrary(storedArticles))
}

export async function saveArticles(articles: ExecutiveArticle[]): Promise<void> {
  const normalized = normalizeArticleCovers(articles.map(normalizeArticle))
  const supabase = getSupabase()
  if (supabase) {
    const client = await supabase
    const { error } = await client.from('site_content').upsert(
      { key: 'articles', value: normalized, updated_at: new Date().toISOString() },
      { onConflict: 'key' },
    )
    if (error) throw new Error(`Unable to save published articles to Supabase: ${error.message}`)
  }
  writeLocalArticles(normalized)
}

export function useArticlesState() {
  const [articles, setArticles] = useState<ExecutiveArticle[]>(readLocalArticles)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadVersion, setReloadVersion] = useState(0)
  const changeVersion = useRef(0)
  const reload = useCallback(() => setReloadVersion((version) => version + 1), [])

  useEffect(() => {
    let active = true
    const versionAtStart = changeVersion.current
    const sync = () => {
      changeVersion.current += 1
      setArticles(readLocalArticles())
      setError('')
      setLoading(false)
    }
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const loaded = await loadArticles()
        if (active && changeVersion.current === versionAtStart) setArticles(loaded)
      } catch (loadError) {
        if (active && changeVersion.current === versionAtStart) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load published articles.')
        }
      } finally {
        if (active && changeVersion.current === versionAtStart) setLoading(false)
      }
    }

    window.addEventListener(ARTICLES_EVENT, sync)
    window.addEventListener('storage', sync)
    void load()
    return () => {
      active = false
      window.removeEventListener(ARTICLES_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [reloadVersion])

  return { articles, loading, error, reload }
}

export function useArticles(): ExecutiveArticle[] {
  return useArticlesState().articles
    .filter((article) => normalizeArticleStatus(article) === 'published')
    .sort((left, right) => {
      const timestamp = (article: ExecutiveArticle) => {
        const values = [article.publishedAt, article.publishedDate, article.updatedAt, article.createdAt]
        for (const value of values) {
          if (!value) continue
          const parsed = Date.parse(value)
          if (Number.isFinite(parsed)) return parsed
        }
        return 0
      }
      const leftDate = timestamp(left)
      const rightDate = timestamp(right)
      return rightDate - leftDate
    })
}
