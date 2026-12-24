import { useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { motion } from 'framer-motion'

type AuraRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  beat?: 0 | 1 | 2 | 3
  variant?: 'rise' | 'glide-left' | 'glide-right'
}

const revealTransition = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
}

const variants = {
  rise: { x: 0, y: 36 },
  'glide-left': { x: 34, y: 20 },
  'glide-right': { x: -34, y: 20 },
}

export function AuraReveal({
  children,
  className = '',
  delay = 0,
  beat = 0,
  variant = 'rise',
}: AuraRevealProps) {
  const offset = variants[variant]
  return (
    <div className="overflow-x-clip">
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale: 0.965, rotateX: 5 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ ...revealTransition, delay: delay + beat * 0.12 }}
      className={`relative isolate perspective-[1400px] ${className}`}
    >
      <motion.div
        aria-hidden="true"
        initial={{ x: '-130%', opacity: 0 }}
        whileInView={{ x: '130%', opacity: [0, 1, 0] }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.8, delay: delay + beat * 0.12 + 0.12, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(16,185,129,0.28), rgba(255,255,255,0.45), transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] top-[-10%] -z-10 h-40 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.12),rgba(10,10,10,0.08)_45%,transparent_72%)] blur-2xl"
      />
      {children}
    </motion.div>
    </div>
  )
}

export function AuraStaggerGroup({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.11 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AuraStaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 36, scale: 0.965, rotateX: 5 },
        visible: { opacity: 1, y: 0, scale: 1, rotateX: 0 },
      }}
      transition={revealTransition}
      className={`relative z-10 pointer-events-auto ${className}`}
    >
      {children}
    </motion.div>
  )
}

type AuraCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  className?: string
}

export function AuraCard({ children, className = '', onMouseMove, ...props }: AuraCardProps) {
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--y', `${event.clientY - bounds.top}px`)
    onMouseMove?.(event)
  }

  return (
    <div
      {...props}
      onMouseMove={handleMouseMove}
      onMouseEnter={(event) => {
        setHovered(true)
        props.onMouseEnter?.(event)
      }}
      onMouseLeave={(event) => {
        setHovered(false)
        props.onMouseLeave?.(event)
      }}
      className={`relative z-10 pointer-events-auto overflow-hidden border border-hairline transition-[border-color,box-shadow,transform] duration-500 ${
        hovered ? 'border-emerald-verify/45 shadow-[0_24px_80px_-40px_rgba(16,185,129,0.32)]' : ''
      } ${className}`}
      style={
        {
          '--x': '50%',
          '--y': '50%',
          backgroundImage:
            'radial-gradient(420px circle at var(--x) var(--y), rgba(16,185,129,0.12), transparent 80%)',
          ...props.style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  )
}
