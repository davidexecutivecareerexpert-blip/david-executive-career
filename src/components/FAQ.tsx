import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './Reveal'

// Edit these answers so they match your actual policies.
const faqs = [
  { q: 'What is the turnaround time?', a: 'Most executive resumes are delivered within 5 to 7 business days after your strategy call. Executive Suite and C-Suite Boardroom packages typically take 7 to 10 business days. Rush delivery can be arranged on request.' },
  { q: 'Do you guarantee ATS compatibility?', a: 'Every document is built and tested against leading applicant tracking systems for structure, keywords and parsing. We guarantee ATS-compatible formatting. No one can ethically guarantee a job offer, but our process is designed to maximise your interview rate.' },
  { q: 'Is my information kept confidential?', a: 'Yes. All client work is strictly confidential. We are happy to sign an NDA before your first call, and we never share your documents or job-search details with employers or third parties.' },
  { q: 'What is your revision policy?', a: 'Each package includes revision rounds until you are fully satisfied with the positioning and content, within 30 days of delivery. Major changes in career direction after delivery may be quoted separately.' },
  { q: 'Who is this designed for?', a: 'Senior Managers stepping into Director roles, VPs and Directors targeting executive seats, and C-Suite or board-level leaders navigating a confidential search.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="border-t border-hairline bg-white py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Questions, answered plainly.</h2>
        </Reveal>
        <div className="divide-y divide-hairline border-y border-hairline">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-serif text-xl font-semibold">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0 rounded-full border border-hairline p-1.5">
                    <Plus size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-[15px] leading-relaxed text-charcoal/80">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
