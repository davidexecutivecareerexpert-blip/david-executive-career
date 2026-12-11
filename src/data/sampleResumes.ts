// Illustrative case studies with fictional people and figures. Used by the hero deck and the Before/After viewer.

export type Tier = 'Senior Manager' | 'VP / Director' | 'C-Suite / Board'
export type PinKind = 'ats' | 'leadership' | 'roi'
export type PinTarget = 'headline' | 'summary' | 'b0' | 'b1' | 'b2' | 'b3'

export type ResumeDoc = { headline: string; summary: string; bullets: string[] }
export type Pin = { id: string; kind: PinKind; target: PinTarget; note: string }

export type CaseStudy = {
  id: string
  tier: Tier
  name: string
  roleLabel: string // short role shown on the hero card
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
    id: 'amara',
    tier: 'Senior Manager',
    name: 'Amara Okafor',
    roleLabel: 'Senior Operations Manager',
    atsBefore: 38,
    atsAfter: 98,
    before: {
      headline: 'Senior Operations Manager',
      summary: 'Hardworking operations professional with 9 years of experience in logistics and warehouse management.',
      bullets: [
        'Responsible for daily logistics and dispatch',
        'Managed warehouse staff and schedules',
        'Worked with suppliers and carriers',
        'Prepared weekly reports',
      ],
    },
    after: {
      headline: 'Senior Operations Manager | Supply Chain Optimization & Network Performance',
      summary: 'Operations leader who spearheaded a $3.2M supply-chain cost optimization while sustaining 99.4% on-time delivery across 14 regional hubs. Targeting Director of Operations roles.',
      bullets: [
        'Spearheaded $3.2M supply-chain cost optimization through carrier consolidation and route redesign',
        'Sustained 99.4% on-time delivery across 14 regional hubs and 1,800+ weekly shipments',
        'Led 62 hub managers and supervisors; cut attrition 21% with a structured leadership pipeline',
        'Introduced an S&OP cadence with Finance and Sales, reducing stock-outs by 31%',
      ],
    },
    atsKeywords: ['Supply Chain Optimization', 'Network Performance', 'On-Time Delivery', 'S&OP', 'cost optimization'],
    beforeIssues: [
      'Duties, not results: nothing a hiring manager can measure.',
      'No scale. 14 hubs and a team of 62 are invisible.',
      'Missing ATS keywords such as supply chain optimization and S&OP.',
    ],
    pins: [
      { id: 'amara-ats', kind: 'ats', target: 'headline', note: 'Headline carries the exact keywords recruiters and ATS filters search for: Supply Chain Optimization, Network Performance.' },
      { id: 'amara-roi', kind: 'roi', target: 'b0', note: 'Passive logistics tasks became a $3.2M cost-optimization result, the number a Director hiring panel remembers.' },
      { id: 'amara-lead', kind: 'leadership', target: 'b2', note: 'Leadership framing: 62 people across 14 hubs with a retention outcome signals readiness for Director scope.' },
    ],
    heroLines: [
      'Spearheaded $3.2M supply-chain cost optimization',
      '99.4% on-time delivery across 14 regional hubs',
      'Led 62 hub managers; cut attrition 21%',
    ],
  },
  {
    id: 'marcus',
    tier: 'VP / Director',
    name: 'Marcus Vance',
    roleLabel: 'VP of Product & Growth',
    atsBefore: 41,
    atsAfter: 97,
    before: {
      headline: 'VP of Product',
      summary: 'Experienced product leader with a strong background in software and team management.',
      bullets: [
        'Managed the product roadmap',
        'Led product and engineering teams',
        'Worked with customers and sales to define features',
        'Reported to the CEO',
      ],
    },
    after: {
      headline: 'VP of Product & Growth | B2B SaaS Scale-Up, EMEA & North America',
      summary: 'Product executive who scaled B2B SaaS ARR from $18M to $64M and built a 45-person product and growth organization across EMEA and North America.',
      bullets: [
        'Scaled ARR from $18M to $64M in three years by repositioning the platform for enterprise buyers',
        'Led a 45-person Product, Design and Growth organization across EMEA and North America',
        'Launched a product-led growth motion and usage-based expansion, lifting net revenue retention to 124%',
        'Presented product strategy and board metrics quarterly to the CEO and investors',
      ],
    },
    atsKeywords: ['B2B SaaS', 'ARR', 'Product-Led Growth', 'net revenue retention', 'EMEA', 'Go-to-Market'],
    beforeIssues: [
      'No revenue, no scale, no outcome. It reads like a job description.',
      '"Led teams" hides a 45-person, two-continent organization.',
      'Nothing signals board exposure or P&L influence.',
    ],
    pins: [
      { id: 'marcus-ats', kind: 'ats', target: 'headline', note: 'Search-ready headline: B2B SaaS, EMEA and North America, Product & Growth. These are the terms executive recruiters filter on.' },
      { id: 'marcus-roi', kind: 'roi', target: 'b0', note: '"Managed the roadmap" became ARR from $18M to $64M: a quantified growth story that justifies VP-level pay.' },
      { id: 'marcus-lead', kind: 'leadership', target: 'b1', note: 'Executive framing: org size, functions and geography show he leads leaders, not just a team.' },
    ],
    heroLines: [
      'Scaled B2B SaaS ARR from $18M to $64M',
      'Led 45-person org across EMEA & North America',
      'Net revenue retention lifted to 124%',
    ],
  },
  {
    id: 'elena',
    tier: 'C-Suite / Board',
    name: 'Elena Rostova',
    roleLabel: 'Chief Financial Officer',
    atsBefore: 44,
    atsAfter: 98,
    before: {
      headline: 'Chief Financial Officer',
      summary: 'Seasoned finance leader with extensive experience in reporting, budgeting and compliance.',
      bullets: [
        'Oversaw financial reporting and budgets',
        'Managed the finance team',
        'Worked with auditors and the board',
        'Supported fundraising and acquisitions',
      ],
    },
    after: {
      headline: 'Chief Financial Officer | Capital Strategy, Cross-Border M&A & IPO Readiness',
      summary: 'CFO who architected a $240M Series D capital raise, executed three cross-border M&A integrations and led IPO governance readiness for a high-growth technology company.',
      bullets: [
        'Architected a $240M Series D capital raise, from investor strategy through close',
        'Executed 3 cross-border M&A integrations across 5 jurisdictions, delivering synergy targets within 12 months',
        'Led IPO governance readiness: SOX controls, audit committee charter and board reporting cadence',
        'Built and led a 70-person global finance organization; advised the Audit & Risk Committee',
      ],
    },
    atsKeywords: ['Capital Strategy', 'Cross-Border M&A', 'IPO Readiness', 'Series D', 'SOX', 'Audit & Risk Committee'],
    beforeIssues: [
      '"Supported fundraising" undersells leading a $240M raise.',
      'No governance language. Boards screen for IPO and SOX readiness.',
      'Generic summary any CFO could claim; no differentiation.',
    ],
    pins: [
      { id: 'elena-ats', kind: 'ats', target: 'headline', note: 'Board-level keywords up front: Capital Strategy, Cross-Border M&A, IPO Readiness. Exactly what search firms query.' },
      { id: 'elena-roi', kind: 'roi', target: 'b0', note: '"Supported fundraising" became an architected $240M Series D, converting support work into ownership.' },
      { id: 'elena-lead', kind: 'leadership', target: 'b2', note: 'Governance framing: SOX, audit committee and board cadence show she is ready to sit in front of a public-company board.' },
    ],
    heroLines: [
      'Architected $240M Series D capital raise',
      '3 cross-border M&A integrations, 5 jurisdictions',
      'Led IPO governance readiness and board reporting',
    ],
  },
]
