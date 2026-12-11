import { motion, useScroll, useTransform } from 'framer-motion'

export default function ClassicBackground() {
  const { scrollYProgress } = useScroll()
  const slowRotate = useTransform(scrollYProgress, [0, 1], [0, 28])
  const reverseRotate = useTransform(scrollYProgress, [0, 1], [0, -22])
  const verticalShift = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-alabaster"
    >
      {/* Subtle architectural paper grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(10,10,10,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.03) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      {/* Soft ambient executive warmth */}
      <motion.div
        style={{ y: verticalShift }}
        className="absolute -top-48 right-[-10%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(10,10,10,0.04)_0%,transparent_70%)]"
      />
      <div className="absolute bottom-[-20%] left-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(5,150,105,0.035)_0%,transparent_70%)]" />

      {/* Classical Global Meridian Rings (echoing the DC logo globe) */}
      <motion.svg
        style={{ rotate: slowRotate }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 180, repeat: Infinity, ease: 'linear' }}
        viewBox="0 0 800 800"
        className="absolute right-[-180px] top-[6%] h-[760px] w-[760px] text-charcoal/[0.055]"
        fill="none"
      >
        <circle cx="400" cy="400" r="340" stroke="currentColor" strokeWidth="1" />
        <circle cx="400" cy="400" r="260" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 8" />
        <ellipse cx="400" cy="400" rx="170" ry="340" stroke="currentColor" strokeWidth="0.9" />
        <ellipse cx="400" cy="400" rx="85" ry="340" stroke="currentColor" strokeWidth="0.75" />
        <ellipse cx="400" cy="400" rx="340" ry="140" stroke="currentColor" strokeWidth="0.9" />
        <line x1="60" y1="400" x2="740" y2="400" stroke="currentColor" strokeWidth="0.75" />
        <line x1="400" y1="60" x2="400" y2="740" stroke="currentColor" strokeWidth="0.75" />
      </motion.svg>

      {/* Secondary Counter-Drifting Compass Arc (bottom-left) */}
      <motion.svg
        style={{ rotate: reverseRotate }}
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 220, repeat: Infinity, ease: 'linear' }}
        viewBox="0 0 600 600"
        className="absolute bottom-[-160px] left-[-140px] h-[580px] w-[580px] text-charcoal/[0.045]"
        fill="none"
      >
        <circle cx="300" cy="300" r="250" stroke="currentColor" strokeWidth="1" />
        <circle cx="300" cy="300" r="190" stroke="currentColor" strokeWidth="0.75" />
        <ellipse cx="300" cy="300" rx="120" ry="250" stroke="currentColor" strokeWidth="0.8" />
        <line x1="50" y1="300" x2="550" y2="300" stroke="currentColor" strokeWidth="0.75" />
      </motion.svg>
    </div>
  )
}
