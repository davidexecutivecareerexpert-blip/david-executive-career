import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BriefcaseBusiness, Clock3, Globe2, Landmark, Network } from 'lucide-react'
import type { SiteBuilderSectionConfig } from '../lib/siteBuilder'

type AdvisoryHub = {
  id: string
  name: string
  region: string
  x: number
  y: number
  industries: string[]
  mandates: string[]
  timezone: string
}

const HUBS: AdvisoryHub[] = [
  {
    id: 'north-america',
    name: 'New York & San Francisco',
    region: 'North America',
    x: 25.5,
    y: 34,
    industries: ['Private Equity', 'Enterprise Tech', 'Global Industrials'],
    mandates: ['C-Suite Transitions', 'Board Appointments', 'Cross-Border Relocation'],
    timezone: 'North American business hours, with coordinated Pacific and Eastern overlap.',
  },
  {
    id: 'uk-europe',
    name: 'London & Zurich',
    region: 'UK & Europe',
    x: 49.2,
    y: 30,
    industries: ['Financial Services', 'Private Equity', 'Enterprise Tech'],
    mandates: ['C-Suite Transitions', 'Board Appointments', 'Cross-Border Relocation'],
    timezone: 'UK and Central European time, with seasonal UTC shifts.',
  },
  {
    id: 'middle-east',
    name: 'Dubai & Riyadh',
    region: 'Middle East',
    x: 62,
    y: 41,
    industries: ['Global Industrials', 'Financial Services', 'Enterprise Tech'],
    mandates: ['C-Suite Transitions', 'Board Appointments', 'Cross-Border Relocation'],
    timezone: 'Arabian Standard Time and Gulf Standard Time, UTC+3 to UTC+4.',
  },
  {
    id: 'asia-pacific',
    name: 'Singapore & Sydney',
    region: 'Asia-Pacific',
    x: 79.5,
    y: 56,
    industries: ['Enterprise Tech', 'Global Industrials', 'Financial Services'],
    mandates: ['C-Suite Transitions', 'Board Appointments', 'Cross-Border Relocation'],
    timezone: 'Singapore Time and Australian Eastern Time, UTC+8 to UTC+11 with seasonal changes.',
  },
  {
    id: 'remote',
    name: 'Global Remote Advisory',
    region: 'Cross-Border Executive Mandates',
    x: 42,
    y: 18,
    industries: ['Private Equity', 'Enterprise Tech', 'Global Industrials', 'Financial Services'],
    mandates: ['C-Suite Transitions', 'Board Appointments', 'Cross-Border Relocation'],
    timezone: 'Flexible coverage across North American, European, Gulf, and Asia-Pacific business hours.',
  },
]

const ROUTES: Record<string, string> = {
  'north-america': 'M 420 90 Q 310 80 255 170',
  'uk-europe': 'M 420 90 Q 455 110 492 150',
  'middle-east': 'M 420 90 Q 540 125 620 205',
  'asia-pacific': 'M 420 90 Q 650 135 795 280',
}

function WorldMap({
  activeId,
  onSelect,
  hubs,
}: {
  activeId: string
  onSelect: (id: string) => void
  hubs: AdvisoryHub[]
}) {
  const routes = hubs
    .map((hub) => ROUTES[hub.id])
    .filter((route): route is string => Boolean(route))

  return (
    <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-white/10 bg-[#0A0E13]">
      <svg
        viewBox="0 0 1000 500"
        role="img"
        aria-label="World map showing five global advisory hubs"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="footprint-land" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#64748B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#475569" stopOpacity="0.09" />
          </linearGradient>
          <radialGradient id="footprint-glow">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1000" height="500" fill="url(#footprint-glow)" />
        <g stroke="#CBD5E1" strokeOpacity="0.07" strokeWidth="1">
          <path d="M0 125H1000M0 250H1000M0 375H1000" />
          <path d="M250 0V500M500 0V500M750 0V500" />
        </g>
        <g fill="url(#footprint-land)" stroke="#94A3B8" strokeOpacity="0.24" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M80 111 99 91 127 79 156 72 182 76 202 85 226 83 246 96 269 101 291 116 284 132 268 141 267 157 249 166 243 181 225 188 214 207 196 218 185 239 170 229 161 208 145 203 136 187 119 183 111 166 94 160 90 143 77 132Z" />
          <path d="M291 71 313 59 338 62 350 77 342 91 323 94 308 88Z" />
          <path d="M219 229 237 225 255 234 267 249 260 267 270 285 262 309 252 331 247 354 234 380 223 407 212 395 208 372 199 351 204 330 198 310 205 292 197 275 204 257 198 242Z" />
          <path d="M442 121 455 107 476 104 491 111 505 105 523 111 539 103 560 107 581 101 600 106 623 100 643 108 667 105 685 114 706 110 726 119 748 117 769 126 794 124 817 133 841 130 858 143 884 143 904 156 930 159 943 174 931 187 905 185 888 194 866 191 849 205 829 208 811 222 787 219 771 232 751 229 736 245 716 240 703 226 687 229 674 214 659 220 650 207 634 214 621 204 605 209 590 199 575 204 560 193 544 199 530 189 516 194 502 185 488 191 476 180 464 183 454 169 442 162Z" />
          <path d="M492 191 512 185 531 193 545 209 551 229 546 250 539 270 529 290 517 311 503 330 492 321 488 302 478 284 481 263 473 246 478 227 472 210Z" />
          <path d="M550 216 565 211 581 218 588 233 583 248 570 254 558 245Z" />
          <path d="M717 227 729 222 740 231 736 245 724 248Z" />
          <path d="M776 333 798 324 824 330 845 343 859 361 846 378 827 386 805 380 788 369 774 352Z" />
          <path d="M915 270 925 265 934 271 931 282 920 283Z" />
        </g>

        <g fill="none" stroke="#34D399" strokeOpacity="0.42" strokeWidth="1.5" strokeDasharray="4 7">
          {routes.map((route) => (
            <motion.path
              key={route}
              d={route}
              initial={{ strokeDashoffset: 11, opacity: 0 }}
              whileInView={{ strokeDashoffset: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          ))}
        </g>
        {hubs.some((hub) => hub.id === 'remote') && <circle cx="420" cy="90" r="52" fill="url(#footprint-glow)" />}
      </svg>

      {hubs.map((hub) => {
        const active = activeId === hub.id
        return (
          <button
            key={hub.id}
            type="button"
            aria-label={`View ${hub.name} advisory details`}
            aria-pressed={active}
            onMouseEnter={() => onSelect(hub.id)}
            onFocus={() => onSelect(hub.id)}
            onClick={() => onSelect(hub.id)}
            style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
            className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <span className="relative flex h-3.5 w-3.5">
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 2.4], opacity: [0.65, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-emerald-400"
              />
              <span className={`relative m-auto h-2.5 w-2.5 rounded-full border border-[#07110D] transition ${active ? 'bg-white shadow-[0_0_16px_rgba(52,211,153,0.95)]' : 'bg-emerald-400 group-hover:bg-white'}`} />
            </span>
            <span className={`absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full border px-2 py-1 text-[8px] font-semibold tracking-wide shadow-lg transition sm:text-[9px] ${
              active
                ? 'border-emerald-400/40 bg-ink text-white'
                : 'border-white/10 bg-ink/90 text-white/65 group-hover:border-emerald-400/30 group-hover:text-white'
            }`}>
              {hub.region}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function HubDetail({ hub }: { hub: AdvisoryHub }) {
  return (
    <motion.div
      key={hub.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="h-full rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-7"
    >
      <div className="flex items-start gap-3 border-b border-white/10 pb-5">
        <span className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-2.5 text-emerald-300">
          <Globe2 size={19} />
        </span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">{hub.region}</p>
          <h3 className="mt-1 font-serif text-xl font-semibold text-white">{hub.name}</h3>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45">
            <BriefcaseBusiness size={13} className="text-emerald-300" /> Primary industries advised
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hub.industries.map((industry) => (
              <span key={industry} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/75">
                {industry}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45">
            <Landmark size={13} className="text-emerald-300" /> Typical mandate scope
          </p>
          <ul className="mt-3 space-y-2">
            {hub.mandates.map((mandate) => (
              <li key={mandate} className="flex items-center gap-2 text-sm text-white/75">
                <span className="h-1 w-1 rounded-full bg-emerald-300" /> {mandate}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/15 p-4">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45">
            <Clock3 size={13} className="text-emerald-300" /> Active timezone coverage
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{hub.timezone}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function GlobalFootprint({
  config,
  featuredHubIds,
}: {
  config?: SiteBuilderSectionConfig
  featuredHubIds?: string[]
}) {
  const hubs = useMemo(
    () => featuredHubIds?.length ? HUBS.filter((hub) => featuredHubIds.includes(hub.id)) : HUBS,
    [featuredHubIds],
  )
  const [activeId, setActiveId] = useState(hubs[0]?.id ?? HUBS[0].id)
  const activeHub = hubs.find((hub) => hub.id === activeId) ?? hubs[0] ?? HUBS[0]

  useEffect(() => {
    if (!hubs.some((hub) => hub.id === activeId)) setActiveId(hubs[0]?.id ?? HUBS[0].id)
  }, [activeId, hubs])

  return (
    <section id="global-footprint" className="container-x mt-16 md:mt-20">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B0D10] p-6 text-white shadow-[0_35px_90px_-50px_rgba(10,10,10,0.75)] sm:p-9 lg:p-11">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-white/10 pb-6">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 sm:text-[11px]">
              <Network size={14} /> {config?.eyebrow || 'Global Advisory Footprint'}
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              {config?.heading || 'Executive counsel across the hubs that shape global mandates.'}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            {config?.body || 'Select a hub to review its industry focus, typical mandate scope, and active timezone coverage.'}
          </p>
        </div>

        <div className="mt-6 grid items-stretch gap-5 lg:mt-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="min-w-0">
            <WorldMap activeId={activeHub.id} onSelect={setActiveId} hubs={hubs} />
            <div role="tablist" aria-label="Global advisory hubs" className="mt-4 flex flex-wrap gap-2">
              {hubs.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  role="tab"
                  aria-selected={activeHub.id === hub.id}
                  onMouseEnter={() => setActiveId(hub.id)}
                  onFocus={() => setActiveId(hub.id)}
                  onClick={() => setActiveId(hub.id)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                    activeHub.id === hub.id
                      ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-200'
                      : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {hub.name}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <HubDetail key={activeHub.id} hub={activeHub} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
