import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import { handleArticleImageError } from '../lib/articlesStore'

type Track = 'Resume & CV Overhaul' | 'Full Executive Branding'
const tracks: Track[] = ['Resume & CV Overhaul', 'Full Executive Branding']

const common = { fill: 'none', stroke: '#0A0A0A', strokeWidth: 1, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const, vectorEffect: 'non-scaling-stroke' as const }

// Hairline isometric icons (1px strokes)
function IsoDiscovery() {
  return (
    <svg viewBox="0 0 160 140" className="h-40 w-full" aria-hidden>
      <g {...common}>
        <path d="M80 18 L136 46 L80 74 L24 46 Z" />
        <path d="M24 46 V86 L80 114 V74" />
        <path d="M136 46 V86 L80 114" />
        <path d="M52 60 L108 32" strokeDasharray="2 3" />
        <circle cx="80" cy="46" r="9" />
        <path d="M80 37 V55 M71 46 H89" />
        <path d="M100 92 L124 80 M100 100 L124 88" />
      </g>
    </svg>
  )
}
function IsoNarrative() {
  return (
    <svg viewBox="0 0 160 140" className="h-40 w-full" aria-hidden>
      <g {...common}>
        <path d="M50 40 L100 16 L136 34 L86 58 Z" />
        <path d="M50 40 V96 L86 114 V58" />
        <path d="M136 34 V90 L86 114" />
        <path d="M62 56 L82 66 M62 68 L82 78 M62 80 L82 90" />
        <path d="M100 40 L118 49 M96 52 L114 61" />
        <path d="M118 96 L132 103 L132 120 L118 113 Z" />
        <path d="M122 106 L128 109" />
      </g>
    </svg>
  )
}
function IsoLaunch() {
  return (
    <svg viewBox="0 0 160 140" className="h-40 w-full" aria-hidden>
      <g {...common}>
        <path d="M80 100 L128 76 L80 52 L32 76 Z" />
        <path d="M32 76 V96 L80 120 L128 96 V76" />
        <path d="M80 120 V100" />
        <path d="M80 94 L80 30" />
        <path d="M80 18 L92 38 L80 44 L68 38 Z" />
        <path d="M68 38 L60 52 L72 48 M92 38 L100 52 L88 48" />
        <path d="M80 100 L80 110" strokeDasharray="2 3" />
      </g>
    </svg>
  )
}

const steps: Record<Track, { n: string; title: string; body: string; icon: JSX.Element; image: string }[]> = {
  'Resume & CV Overhaul': [
    { n: '01', title: 'Discovery & Positioning', body: 'A 45-minute strategy call to map your career, quantify your wins and define the exact roles you are targeting.', icon: <IsoDiscovery />, image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85' },
    { n: '02', title: 'Narrative & ATS Architecture', body: 'We rewrite your resume as a board-level value story, then engineer keywords and structure to clear ATS filters.', icon: <IsoNarrative />, image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85' },
    { n: '03', title: 'Executive Launch', body: 'Final polished resume and cover letter delivered in ATS and print-ready formats, with a revision round included.', icon: <IsoLaunch />, image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85' },
  ],
  'Full Executive Branding': [
    { n: '01', title: 'Discovery & Positioning', body: 'Deep-dive on your leadership brand, target boards and firms, compensation goals and stakeholder perception.', icon: <IsoDiscovery />, image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85' },
    { n: '02', title: 'Narrative & ATS Architecture', body: 'Resume, LinkedIn authority profile and executive bio built from one consistent narrative that recruiters can verify.', icon: <IsoNarrative />, image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85' },
    { n: '03', title: 'Executive Launch', body: 'Outreach scripts, recruiter targeting plan and interview strategy coaching to convert visibility into offers.', icon: <IsoLaunch />, image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85' },
  ],
}

export default function Process() {
  const [track, setTrack] = useState<Track>('Resume & CV Overhaul')
  return (
    <section id="process" className="border-t border-hairline bg-alabaster py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">The process</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">Three precise steps from where you are to where you belong.</h2>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <div role="tablist" className="inline-flex flex-wrap justify-center rounded-full border border-hairline bg-white p-1">
            {tracks.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={track === t}
                onClick={() => setTrack(t)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${track === t ? 'bg-ink text-white' : 'text-charcoal hover:text-ink'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={track}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline md:grid-cols-3"
          >
            {steps[track].map((s) => (
              <div key={s.n} className="group bg-white p-8 transition hover:bg-alabaster">
                <div className="relative h-44 overflow-hidden rounded-xl border border-hairline bg-alabaster">
                  <img src={s.image} alt="" onError={handleArticleImageError} className="h-full w-full object-cover grayscale-[30%] sepia-[14%] transition duration-700 group-hover:grayscale-0 group-hover:sepia-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
                  <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 p-2 text-ink backdrop-blur-sm">{s.icon}</div>
                </div>
                <p className="mt-6 font-serif text-sm text-charcoal/50">{s.n}</p>
                <h3 className="mt-1 text-2xl font-semibold leading-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">{s.body}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
