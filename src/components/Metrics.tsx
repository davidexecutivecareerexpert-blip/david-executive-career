import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import Reveal from './Reveal'
import { useContent } from '../lib/useContent'
import { AuraStaggerGroup, AuraStaggerItem } from './AuraReveal'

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

export default function Metrics() {
  const metrics = useContent('metrics')
  return (
    <section className="bg-alabaster py-12 md:py-16">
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

        <AuraStaggerGroup className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline md:mt-10 md:grid-cols-3">
          {metrics.map((m, i) => (
            <AuraStaggerItem key={m.id} className="h-full">
              <div className={`flex h-full min-h-[260px] flex-col justify-between p-8 sm:p-10 ${i === 1 ? 'bg-obsidian text-white' : 'bg-white'}`}>
                <span className={`text-6xl font-semibold tracking-tight sm:text-7xl font-serif ${i === 1 ? 'text-white' : 'text-ink'}`}>
                  <Counter key={m.value + m.prefix + m.suffix} to={m.value} prefix={m.prefix} suffix={m.suffix} />
                </span>
                <p className={`mt-10 max-w-[16rem] text-sm leading-relaxed ${i === 1 ? 'text-white/70' : 'text-charcoal/75'}`}>
                  {m.label}
                </p>
              </div>
            </AuraStaggerItem>
          ))}
        </AuraStaggerGroup>
        <p className="mt-4 text-xs text-charcoal/50">Figures reflect aggregate client outcomes.</p>
      </div>
    </section>
  )
}
