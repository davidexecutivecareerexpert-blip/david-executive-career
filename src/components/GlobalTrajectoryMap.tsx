import { motion } from 'framer-motion'
import { Globe2, ArrowUpRight } from 'lucide-react'
import { AuraStaggerGroup, AuraStaggerItem } from './AuraReveal'

const GRID_LINES = [20, 40, 60, 80]

const HUBS = [
  { city: 'New York & Toronto', label: 'New York', region: 'North America', focus: 'Fortune 500, SaaS & Private Equity', x: 24, y: 38 },
  { city: 'London & Frankfurt', label: 'London', region: 'UK & Europe', focus: 'Global Banking, FinTech & Enterprise', x: 48, y: 30 },
  { city: 'Lagos & Johannesburg', label: 'Lagos', region: 'Africa Executive Hub', focus: 'Energy, Telecoms, Banking & Multinationals', x: 51, y: 62 },
  { city: 'Dubai & Riyadh', label: 'Dubai', region: 'Middle East (MENA)', focus: 'Sovereign Projects, Infrastructure & Strategy', x: 62, y: 46 },
  { city: 'Singapore & Sydney', label: 'Singapore', region: 'Asia-Pacific', focus: 'Regional Headquarters & Cross-Border Tech', x: 80, y: 60 },
]

export default function GlobalTrajectoryMap() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <div className="rounded-3xl border border-hairline bg-ink p-8 text-white shadow-xl md:p-12">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
                <Globe2 size={14} /> Cross-Border Career Mobility
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Global Executive Placement Corridors
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/70">
              Whether stepping into a regional C-suite mandate or relocating across international financial capitals, your narrative is calibrated for global executive search standards.
            </p>
          </div>

          {/* Animated Trajectory Radar + Hub Cards */}
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Stylized Interactive Trajectory Radar */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03] p-4">
              <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
                {/* Architectural latitude/longitude grid */}
                {GRID_LINES.map((pos) => (
                  <g key={pos}>
                    <line x1="0" y1={pos} x2="100" y2={pos} stroke="rgba(255,255,255,0.07)" strokeWidth="0.3" />
                    <line x1={pos} y1="0" x2={pos} y2="100" stroke="rgba(255,255,255,0.07)" strokeWidth="0.3" />
                  </g>
                ))}

                {/* Animated Trajectory Arcs Connecting Global Hubs */}
                <motion.path
                  d="M 51 62 Q 44 42 48 30"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="0.55"
                  strokeDasharray="1.5 1.5"
                  initial={{ opacity: 0, strokeDashoffset: 1.5 }}
                  whileInView={{ opacity: 1, strokeDashoffset: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M 48 30 Q 36 24 24 38"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="0.55"
                  strokeDasharray="1.5 1.5"
                  initial={{ opacity: 0, strokeDashoffset: 1.5 }}
                  whileInView={{ opacity: 1, strokeDashoffset: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 1.5, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M 51 62 Q 58 52 62 46"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="0.55"
                  strokeDasharray="1.5 1.5"
                  initial={{ opacity: 0, strokeDashoffset: 1.5 }}
                  whileInView={{ opacity: 1, strokeDashoffset: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 1.4, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M 62 46 Q 72 48 80 60"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="0.55"
                  strokeDasharray="1.5 1.5"
                  initial={{ opacity: 0, strokeDashoffset: 1.5 }}
                  whileInView={{ opacity: 1, strokeDashoffset: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 1.4, ease: 'easeInOut' }}
                />
              </svg>

              {/* Pulsing Hub Nodes */}
              {HUBS.map((hub) => (
                <div
                  key={hub.city}
                  style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span className="relative flex h-3.5 w-3.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border border-ink bg-emerald-400" />
                  </span>
                  <div className="mt-1.5 whitespace-nowrap rounded-md bg-black/85 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white shadow">
                    {hub.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Hub Breakdown List */}
            <AuraStaggerGroup className="space-y-3.5">
              {HUBS.map((hub) => (
                <AuraStaggerItem
                  key={hub.city}
                  className="flex items-start justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
                      {hub.region}
                    </div>
                    <div className="mt-0.5 font-serif text-base font-semibold text-white">
                      {hub.city}
                    </div>
                    <div className="mt-0.5 text-xs text-white/65">{hub.focus}</div>
                  </div>
                  <ArrowUpRight size={16} className="shrink-0 text-white/40" />
                </AuraStaggerItem>
              ))}
            </AuraStaggerGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
