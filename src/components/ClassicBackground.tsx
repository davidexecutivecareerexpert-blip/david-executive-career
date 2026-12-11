import { motion, useScroll, useTransform } from 'framer-motion'

export default function ClassicBackground() {
  const { scrollYProgress } = useScroll()
  const verticalShift = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Architectural drafting grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(10,10,10,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.055) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Soft ambient depth */}
      <motion.div
        style={{ y: verticalShift }}
        className="absolute -top-40 right-[-8%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(10,10,10,0.06)_0%,transparent_70%)]"
      />
      <div className="absolute bottom-[-15%] left-[-8%] h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(5,150,105,0.06)_0%,transparent_70%)]" />

      {/* Classical Rotating Global Meridian Sphere (Top-Right) */}
      <motion.svg
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        viewBox="0 0 800 800"
        className="absolute right-[-160px] top-[4%] h-[740px] w-[740px] text-charcoal/[0.13]"
        fill="none"
      >
        <circle cx="400" cy="400" r="340" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="400" cy="400" r="265" stroke="currentColor" strokeWidth="1" strokeDasharray="6 10" />
        <ellipse cx="400" cy="400" rx="170" ry="340" stroke="currentColor" strokeWidth="1.15" />
        <ellipse cx="400" cy="400" rx="85" ry="340" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="400" cy="400" rx="340" ry="145" stroke="currentColor" strokeWidth="1.15" />
        <line x1="60" y1="400" x2="740" y2="400" stroke="currentColor" strokeWidth="1" />
        <line x1="400" y1="60" x2="400" y2="740" stroke="currentColor" strokeWidth="1" />
      </motion.svg>

      {/* Secondary Counter-Rotating Compass Ring (Bottom-Left) */}
      <motion.svg
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        viewBox="0 0 600 600"
        className="absolute bottom-[-140px] left-[-120px] h-[560px] w-[560px] text-charcoal/[0.11]"
        fill="none"
      >
        <circle cx="300" cy="300" r="250" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="300" cy="300" r="190" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
        <ellipse cx="300" cy="300" rx="120" ry="250" stroke="currentColor" strokeWidth="1.1" />
        <line x1="50" y1="300" x2="550" y2="300" stroke="currentColor" strokeWidth="1" />
      </motion.svg>
    </div>
  )
}
