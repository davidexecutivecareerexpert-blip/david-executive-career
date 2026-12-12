export type Tier = 'Senior Manager' | 'VP / Director' | 'C-Suite / Board'
export type PinKind = 'ats' | 'leadership' | 'roi'
export type PinTarget = 'headline' | 'summary' | 'b0' | 'b1' | 'b2' | 'b3'

export type ResumeDoc = {
  headline: string
  summary: string
  boardSummary?: string
  bullets: string[]
  metrics?: string[]
}
export type Pin = { id: string; kind: PinKind; target: PinTarget; note: string }

export type CaseStudy = {
  id: string
  tier: Tier
  name: string
  roleLabel: string
  location: string
  before: ResumeDoc
  after: ResumeDoc
  atsBefore: number
  atsAfter: number
  atsKeywords: string[]
  beforeIssues: string[]
  pins: Pin[]
  heroLines: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'jonathan-mercer',
    tier: 'C-Suite / Board',
    name: 'Jonathan Mercer',
    roleLabel: 'Chief Financial Officer',
    location: 'London / New York',
    atsBefore: 42,
    atsAfter: 98,
    before: {
      headline: 'Chief Financial Officer',
      summary: 'Finance leader with experience in reporting, budgeting, controls, and investor relations.',
      bullets: [
        'Oversaw financial reporting and annual budgets',
        'Managed the finance team and audit process',
        'Supported fundraising and acquisition work',
        'Reported to the CEO and board',
      ],
    },
    after: {
      headline: 'Chief Financial Officer | Global SaaS, FinTech & Capital Strategy',
      summary: 'Chief financial officer with a record of scaling global SaaS and FinTech platforms, strengthening capital efficiency, and preparing high-growth businesses for institutional scrutiny.',
      boardSummary:
        'P&L exposure: $410M enterprise scale | Capital raised: $285M across growth and strategic rounds | Governance: Audit and Risk Committee, IPO readiness, and investor reporting.',
      bullets: [
        'Led a $285M capital programme across growth and strategic rounds, improving cash runway by 19 months.',
        'Expanded free cash flow by 34% through pricing discipline, working-capital controls, and portfolio prioritization.',
        'Directed three cross-border acquisitions, delivering 91% of identified synergies within 14 months.',
        'Built a 78-person global finance organization and established board reporting across London and New York.',
      ],
      metrics: ['$285M capital programme', '34% free cash flow growth', '91% synergy delivery'],
    },
    atsKeywords: ['Global SaaS', 'FinTech', 'Capital Strategy', 'Free Cash Flow', 'M&A', 'Audit and Risk Committee'],
    beforeIssues: [
      'Capital programme ownership and scale are invisible.',
      'No clear evidence of board governance or investor readiness.',
      'The summary could describe any CFO without differentiating the record.',
    ],
    pins: [
      { id: 'jonathan-ats', kind: 'ats', target: 'headline', note: 'The headline combines Global SaaS, FinTech, and capital strategy, giving retained search partners a precise classification.' },
      { id: 'jonathan-roi', kind: 'roi', target: 'b0', note: 'A $285M capital programme and 19-month runway extension establish direct fiduciary impact.' },
      { id: 'jonathan-lead', kind: 'leadership', target: 'b3', note: 'A 78-person global finance organization and board reporting cadence show enterprise-level leadership.' },
    ],
    heroLines: [
      '$285M capital programme led',
      '34% free cash flow growth',
      '78-person global finance organization',
    ],
  },
  {
    id: 'claire-beaumont',
    tier: 'VP / Director',
    name: 'Claire Beaumont',
    roleLabel: 'VP of Global Operations & Supply Chain',
    location: 'Zurich / Frankfurt',
    atsBefore: 39,
    atsAfter: 97,
    before: {
      headline: 'VP of Operations',
      summary: 'Operations leader with experience in manufacturing, logistics, suppliers, and team management.',
      bullets: [
        'Managed plant and logistics operations',
        'Worked with suppliers and regional teams',
        'Led operational improvement projects',
        'Reported weekly performance results',
      ],
    },
    after: {
      headline: 'VP of Global Operations & Supply Chain | Enterprise Manufacturing & Network Transformation',
      summary: 'Global operations executive who transformed multi-market manufacturing networks, improved service reliability, and converted supply-chain complexity into measurable margin and working-capital value.',
      boardSummary:
        'P&L exposure: €620M operating network | Team leadership: 1,150 employees across 11 plants | Governance: global S&OP, risk, capacity, and supplier performance.',
      bullets: [
        'Delivered €48M in annual productivity savings through network redesign, automation, and supplier consolidation.',
        'Improved on-time delivery from 91% to 99.2% across 11 manufacturing plants and 24 markets.',
        'Reduced working capital by €62M while increasing forecast accuracy to 97%.',
        'Led a 1,150-person global operations organization and established a unified executive S&OP cadence.',
      ],
      metrics: ['€48M annual savings', '99.2% on-time delivery', '€62M working capital released'],
    },
    atsKeywords: ['Global Operations', 'Supply Chain', 'Enterprise Manufacturing', 'S&OP', 'Network Transformation', 'Working Capital'],
    beforeIssues: [
      'The €620M network scope and 1,150-person leadership remit are missing.',
      'Operational improvement is described without margin or working-capital outcomes.',
      'No clear evidence of global governance or executive S&OP ownership.',
    ],
    pins: [
      { id: 'claire-ats', kind: 'ats', target: 'headline', note: 'Global Operations, Supply Chain, and Enterprise Manufacturing define the exact executive search category.' },
      { id: 'claire-roi', kind: 'roi', target: 'b0', note: '€48M in annual savings converts operational work into a measurable enterprise result.' },
      { id: 'claire-lead', kind: 'leadership', target: 'b3', note: 'A 1,150-person organization and unified S&OP cadence establish VP-level operating authority.' },
    ],
    heroLines: [
      '€48M annual productivity savings',
      '99.2% on-time delivery across 11 plants',
      '1,150 employees led globally',
    ],
  },
  {
    id: 'henrik-lindqvist',
    tier: 'C-Suite / Board',
    name: 'Henrik Lindqvist',
    roleLabel: 'Chief Product & Strategy Officer',
    location: 'Stockholm / London',
    atsBefore: 43,
    atsAfter: 98,
    before: {
      headline: 'Chief Product Officer',
      summary: 'Product executive with experience in platform strategy, product teams, and customer research.',
      bullets: [
        'Led product strategy and roadmap planning',
        'Managed product and engineering teams',
        'Worked with sales and customers',
        'Reported to the CEO',
      ],
    },
    after: {
      headline: 'Chief Product & Strategy Officer | B2B Cloud Platform, Portfolio Growth & Market Expansion',
      summary: 'Product and strategy executive who grew a B2B cloud platform across enterprise markets, aligned portfolio investment with board priorities, and converted customer insight into durable recurring revenue.',
      boardSummary:
        'P&L exposure: $290M product portfolio | Team leadership: 420 product, design, and engineering leaders | Governance: quarterly portfolio, pricing, and market expansion reviews.',
      bullets: [
        'Expanded annual recurring revenue from $86M to $224M through platform repositioning and enterprise expansion.',
        'Led a 420-person Product, Design, and Engineering organization across four international markets.',
        'Improved net revenue retention from 108% to 126% by rebuilding packaging, adoption, and expansion motions.',
        'Presented portfolio investment, pricing, and market-entry decisions to the board and executive committee.',
      ],
      metrics: ['$138M ARR growth', '126% net revenue retention', '420-person global organization'],
    },
    atsKeywords: ['B2B Cloud Platform', 'Product Strategy', 'Portfolio Growth', 'ARR', 'Net Revenue Retention', 'Market Expansion'],
    beforeIssues: [
      'No evidence of portfolio P&L or recurring-revenue growth.',
      'A 420-person international organization is hidden behind general team leadership.',
      'Board-level portfolio and pricing decisions are absent.',
    ],
    pins: [
      { id: 'henrik-ats', kind: 'ats', target: 'headline', note: 'B2B Cloud Platform, Product Strategy, and Market Expansion place the candidate in the right executive search category.' },
      { id: 'henrik-roi', kind: 'roi', target: 'b0', note: '$138M in ARR growth shows direct ownership of enterprise product value.' },
      { id: 'henrik-lead', kind: 'leadership', target: 'b3', note: 'Board portfolio, pricing, and market-entry decisions demonstrate strategy-level authority.' },
    ],
    heroLines: [
      '$138M ARR growth',
      '126% net revenue retention',
      '420-person global product organization',
    ],
  },
]
