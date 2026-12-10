import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import Reveal from './Reveal'

function Counter({ to, prefix = '', suffix = '', format }: { to: number; prefix?: string; suffix?: string; format?: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setVal(v) })
    return () => c.stop()
  }, [inView, to])
  const shown = format ? format(val) : Math.round(val).toLocaleString()
  return <span ref={ref}>{prefix}{shown}{suffix}</span>
}

const metrics = [
  { node: <Counter to={94} suffix="%" />, label: 'Interview conversion rate within 30 days', dark: false },
  { node: <Counter to={48} prefix="+$" suffix="K" />, label: 'Average executive compensation increase', dark: true },
  { node: <Counter to={1200} suffix="+" />, label: 'Global leaders placed across 4 continents', dark: false },
]

export default function Metrics() {
  return (
    <section className="bg-alabaster py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Executive impact</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Your career is a portfolio of outcomes.{' '}
            <span className="italic text-charcoal/60">We present it that way.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/80">
            Hiring committees do not read job descriptions. They scan for scale, accountability and
            measurable results in seconds. Every document we build is engineered for that
            six-second decision.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline md:grid-cols-3">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.12} y={40} className="h-full">
              <div className={`flex h-full min-h-[260px] flex-col justify-between p-8 sm:p-10 ${m.dark ? 'bg-obsidian text-white' : 'bg-white'}`}>
                <span className={`text-6xl font-semibold tracking-tight sm:text-7xl font-serif ${m.dark ? 'text-white' : 'text-ink'}`}>
                  {m.node}
                </span>
                <p className={`mt-10 max-w-[16rem] text-sm leading-relaxed ${m.dark ? 'text-white/70' : 'text-charcoal/75'}`}>
                  {m.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-charcoal/50">Figures reflect aggregate client outcomes.</p>
      </div>
    </section>
  )
}
