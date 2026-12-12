import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './Reveal'
import { useContent } from '../lib/useContent'

export default function FAQ({ limit }: { limit?: number }) {
  const faqs = useContent('faqs')
  const visibleFaqs = limit ? faqs.slice(0, limit) : faqs
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="border-t border-hairline bg-white py-12 md:py-16">
      <div className="container-x grid gap-6 md:gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Questions, answered plainly.</h2>
        </Reveal>
        <div className="divide-y divide-hairline border-y border-hairline">
          {visibleFaqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.id}>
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
