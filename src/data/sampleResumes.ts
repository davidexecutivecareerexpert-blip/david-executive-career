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
    id: 'amara',
    tier: 'Senior Manager',
    name: 'Amara Sterling',
    roleLabel: 'Senior Operations Manager',
    location: 'London · United Kingdom',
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
      headline: 'Senior Operations Manager | Supply Chain Transformation & Network Performance',
      summary: 'Enterprise operations leader with 9 years of experience transforming multi-market logistics networks, building high-performing teams, and converting operational complexity into measurable commercial value.',
      boardSummary:
        'P&L exposure: £38M annual network cost | Team leadership: 62 managers across 14 hubs | Governance: weekly S&OP, operational risk, and carrier performance reviews.',
      bullets: [
        'Spearheaded a £3.2M supply-chain cost transformation through carrier consolidation, route redesign, and demand segmentation.',
        'Sustained 99.4% on-time delivery across 14 regional hubs and 1,800+ weekly shipments while improving service quality.',
        'Led 62 hub managers and supervisors, reducing attrition by 21% through a structured succession and leadership pipeline.',
        'Rebuilt the S&OP cadence with Finance and Sales, reducing stock-outs by 31% and improving forecast accuracy to 96%.',
      ],
      metrics: ['£3.2M cost transformed', '99.4% delivery reliability', '31% fewer stock-outs'],
    },
    atsKeywords: ['Supply Chain Transformation', 'Network Performance', 'On-Time Delivery', 'S&OP', 'cost optimization'],
    beforeIssues: [
      'Duties replace outcomes: there is no business case to remember.',
      'The £38M cost scope and 62-person leadership remit remain invisible.',
      'Missing executive taxonomy such as supply chain transformation and S&OP.',
    ],
    pins: [
      { id: 'amara-ats', kind: 'ats', target: 'headline', note: 'The headline carries the exact operating-model language retained search partners use to classify and source this mandate.' },
      { id: 'amara-roi', kind: 'roi', target: 'b0', note: 'A £3.2M cost transformation gives the hiring panel a clear commercial result, not another description of logistics work.' },
      { id: 'amara-lead', kind: 'leadership', target: 'b2', note: 'Leadership scale, succession depth, and a 21% attrition reduction show readiness for Director-level accountability.' },
    ],
    heroLines: [
      '£3.2M supply-chain cost transformation',
      '99.4% on-time delivery across 14 hubs',
      '62 managers led; attrition reduced 21%',
    ],
  },
  {
    id: 'marcus',
    tier: 'VP / Director',
    name: 'Marcus Vance',
    roleLabel: 'VP of Product & Growth',
    location: 'New York · United States',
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
      summary: 'Product growth executive who scaled enterprise SaaS from $18M to $64M ARR, built a 45-person global organization, and aligned product investment with board-level growth and retention outcomes.',
      boardSummary:
        'P&L exposure: $64M ARR portfolio | Team leadership: 45 product, design, and growth leaders | Governance: quarterly board strategy, capital allocation, and growth-market reviews.',
      bullets: [
        'Scaled ARR from $18M to $64M in three years by repositioning the platform for enterprise buyers and opening two priority markets.',
        'Led a 45-person Product, Design, and Growth organization across EMEA and North America with a unified operating cadence.',
        'Launched product-led growth and usage-based expansion, lifting net revenue retention from 107% to 124%.',
        'Presented growth strategy, portfolio investment decisions, and customer economics quarterly to the CEO and investors.',
      ],
      metrics: ['$46M ARR growth', '124% net retention', '45-person global org'],
    },
    atsKeywords: ['B2B SaaS', 'ARR', 'Product-Led Growth', 'net revenue retention', 'EMEA', 'Go-to-Market'],
    beforeIssues: [
      'No growth economics: the $46M ARR increase is absent.',
      'A 45-person, two-continent organization is hidden behind “led teams.”',
      'Board exposure and capital-allocation authority are never made visible.',
    ],
    pins: [
      { id: 'marcus-ats', kind: 'ats', target: 'headline', note: 'A search-ready headline combines B2B SaaS, product growth, and market scope, the taxonomy used to qualify VP-level mandates.' },
      { id: 'marcus-roi', kind: 'roi', target: 'b0', note: 'The $46M ARR increase converts roadmap ownership into an enterprise growth result with direct relevance to compensation and mandate scope.' },
      { id: 'marcus-lead', kind: 'leadership', target: 'b1', note: 'Org size, functions, and geography establish that he leads leaders across a complex international operating model.' },
    ],
    heroLines: [
      '$46M ARR growth across EMEA & North America',
      '45-person product, design & growth organization',
      'Net revenue retention increased to 124%',
    ],
  },
  {
    id: 'elena',
    tier: 'C-Suite / Board',
    name: 'Elena Rostova',
    roleLabel: 'Chief Financial Officer',
    location: 'Dubai · United Arab Emirates',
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
      summary: 'CFO and board adviser with a record of capital formation, cross-border integration, and governance transformation across high-growth technology businesses.',
      boardSummary:
        'P&L exposure: $310M enterprise scale | Capital raised: $240M Series D | Governance: Audit & Risk Committee, IPO readiness, SOX, and investor reporting.',
      bullets: [
        'Led a $240M Series D capital raise, from investor strategy and diligence through closing, while strengthening the balance sheet for international expansion.',
        'Executed three cross-border M&A integrations across five jurisdictions, delivering 96% of identified synergies within 12 months.',
        'Led IPO governance readiness, including SOX controls, audit committee charter, disclosure processes, and board reporting cadence.',
        'Built and led a 70-person global finance organization and advised the Audit & Risk Committee on capital allocation and enterprise risk.',
      ],
      metrics: ['$240M capital raised', '96% synergy delivery', '5-jurisdiction integration'],
    },
    atsKeywords: ['Capital Strategy', 'Cross-Border M&A', 'IPO Readiness', 'Series D', 'SOX', 'Audit & Risk Committee'],
    beforeIssues: [
      '“Supported fundraising” obscures ownership of a $240M raise.',
      'No board or governance evidence: IPO, SOX, and audit committee readiness are missing.',
      'The summary could describe any CFO and does not distinguish enterprise value creation.',
    ],
    pins: [
      { id: 'elena-ats', kind: 'ats', target: 'headline', note: 'Board-level taxonomy, including Capital Strategy, Cross-Border M&A, and IPO Readiness, places the candidate in the right executive search architecture.' },
      { id: 'elena-roi', kind: 'roi', target: 'b0', note: 'Ownership of a $240M capital raise turns support work into a quantified enterprise outcome with clear fiduciary impact.' },
      { id: 'elena-lead', kind: 'leadership', target: 'b2', note: 'SOX, audit committee, and board reporting evidence demonstrates governance readiness at the highest level.' },
    ],
    heroLines: [
      '$240M Series D capital raise architected',
      '3 cross-border integrations across 5 jurisdictions',
      'IPO governance readiness & board reporting',
    ],
  },
]
