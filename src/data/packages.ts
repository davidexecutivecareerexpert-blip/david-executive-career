export type DeliverableId = 'resume' | 'cover' | 'linkedin' | 'bio' | 'interview'

export const DELIVERABLES: Record<DeliverableId, string> = {
  resume: 'ATS Executive Resume',
  cover: 'Executive Cover Letter',
  linkedin: 'LinkedIn Authority Makeover',
  bio: 'Executive Bio',
  interview: '1-on-1 Executive Interview & Offer Strategy',
}

export type Tier = {
  id: string
  name: string
  target: string
  tag: string
  items: DeliverableId[]
  outcome: string
}

// Consultation only: no public pricing anywhere on the site.
export const TIERS: Tier[] = [
  {
    id: 'architecture',
    name: 'Executive Resume Architecture',
    target: 'Senior Managers & Directors',
    tag: 'Foundation',
    items: ['resume', 'cover'],
    outcome: 'An ATS-proof, impact-led resume that earns the interview.',
  },
  {
    id: 'branding',
    name: 'Full Executive Branding Suite',
    target: 'VPs & Senior Executives',
    tag: 'Most requested',
    items: ['resume', 'linkedin', 'bio'],
    outcome: 'One consistent executive narrative across resume, LinkedIn and bio.',
  },
  {
    id: 'boardroom',
    name: 'C-Suite & Boardroom Advisory',
    target: 'C-Level & Board Candidates',
    tag: 'Complete',
    items: ['resume', 'linkedin', 'bio', 'interview'],
    outcome: 'The full suite plus 1-on-1 interview and offer strategy for the final stage.',
  },
]

export const GENERAL_OPTION = 'Free Resume Audit / Not sure yet'
export const PACKAGE_OPTIONS = [GENERAL_OPTION, ...TIERS.map((t) => t.name)]
