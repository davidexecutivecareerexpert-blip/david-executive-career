// Default public content. The Admin dashboard can override all of this.
// Anonymized illustrative testimonials. Replace with verified, permissioned client stories before launch.

export type Testimonial = { id: string; quote: string; name: string; from: string; to: string; company: string }
export type Faq = { id: string; q: string; a: string }
export type MetricItem = { id: string; value: string; prefix: string; suffix: string; label: string }

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  { id: 't1', quote: 'Within three weeks of the new resume I had four director-level interviews. The positioning was the difference.', name: 'Executive Client • Strategy Director', from: 'Senior Manager, Retail', to: 'Director, Strategy', company: 'Global consultancy' },
  { id: 't2', quote: 'I stopped getting auto-rejections. Every bullet now has a number and a reason a board would care.', name: 'Executive Client • VP, Supply Chain', from: 'Director, Operations', to: 'VP, Supply Chain', company: 'Fortune 500 manufacturer' },
  { id: 't3', quote: 'The interview strategy session changed how I negotiated. I closed my offer well above my initial ask.', name: 'Executive Client • Chief Financial Officer', from: 'VP, Finance', to: 'CFO', company: 'Listed technology company' },
  { id: 't4', quote: 'My resume, LinkedIn and bio finally told one consistent story. Recruiters started reaching out to me.', name: 'Executive Client • Chief Product Officer', from: 'Head of Product', to: 'Chief Product Officer', company: 'Scale-up, Series D' },
]

export const DEFAULT_FAQS: Faq[] = [
  { id: 'f1', q: 'What is the turnaround time?', a: 'Timelines are agreed during your consultation and depend on the scope of your engagement. Most resume projects are delivered within 5 to 10 business days. Rush delivery can be arranged on request.' },
  { id: 'f2', q: 'Do you guarantee ATS compatibility?', a: 'Every document is built and tested against leading applicant tracking systems for structure, keywords and parsing. We guarantee ATS-compatible formatting. No one can ethically guarantee a job offer, but our process is designed to maximise your interview rate.' },
  { id: 'f3', q: 'Is my information kept confidential?', a: 'Yes. All client work is strictly confidential. We are happy to sign an NDA before your first call, and we never share your documents or job-search details with employers or third parties.' },
  { id: 'f4', q: 'What is your revision policy?', a: 'Each engagement includes revision rounds until you are fully satisfied with the positioning and content, within 30 days of delivery. Major changes in career direction after delivery may be scoped separately.' },
  { id: 'f5', q: 'How does pricing work?', a: 'Every engagement is custom and scoped by consultation only. Book a free executive audit and we will recommend the right level of support for your goals before any commitment.' },
]

export const DEFAULT_METRICS: MetricItem[] = [
  { id: 'm1', value: '3-5 Years', prefix: '', suffix: '', label: 'Recruitment & Career Advisory Experience' },
  { id: 'm2', value: 'International Focus', prefix: '', suffix: '', label: 'Connecting professional talent with opportunities across markets.' },
  { id: 'm3', value: 'Personalized Approach', prefix: '', suffix: '', label: 'Individual career positioning and opportunity assessment.' },
  { id: 'm4', value: 'End-to-End Guidance', prefix: '', suffix: '', label: 'From professional profile evaluation to targeted opportunity sourcing.' },
  { id: 'm5', value: 'Our Standard', prefix: '', suffix: '', label: 'Quality, discretion, professionalism, and meaningful career progression.' },
]
