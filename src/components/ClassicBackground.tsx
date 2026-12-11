import { motion, useScroll, useTransform } from 'framer-motion'

export default function ClassicBackground() {
  const { scrollYProgress } = useScroll()
  const verticalShift = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#EAE6DC]"
    >
      {/* Richer architectural drafting grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15,15,15,0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,15,15,0.075) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      {/* Deep ambient tonal shading for sculptural depth */}
      <motion.div
        style={{ y: verticalShift }}
        className="absolute -top-40 right-[-6%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.11)_0%,transparent_70%)]"
      />
      <div className="absolute bottom-[-15%] left-[-6%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(6,78,59,0.09)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#E5E0D5]/60 via-transparent to-[#DFD9CC]/80" />

      {/* Classical Rotating Global Meridian Sphere (Top-Right) */}
      <motion.svg
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        viewBox="0 0 800 800"
        className="absolute right-[-150px] top-[4%] h-[740px] w-[740px] text-charcoal/[0.18]"
        fill="none"
      >
        <circle cx="400" cy="400" r="340" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="400" cy="400" r="265" stroke="currentColor" strokeWidth="1.1" strokeDasharray="6 10" />
        <ellipse cx="400" cy="400" rx="170" ry="340" stroke="currentColor" strokeWidth="1.25" />
        <ellipse cx="400" cy="400" rx="85" ry="340" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="400" cy="400" rx="340" ry="145" stroke="currentColor" strokeWidth="1.25" />
        <line x1="60" y1="400" x2="740" y2="400" stroke="currentColor" strokeWidth="1.1" />
        <line x1="400" y1="60" x2="400" y2="740" stroke="currentColor" strokeWidth="1.1" />
      </motion.svg>

      {/* Secondary Counter-Rotating Compass Ring (Bottom-Left) */}
      <motion.svg
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        viewBox="0 0 600 600"
        className="absolute bottom-[-130px] left-[-110px] h-[560px] w-[560px] text-charcoal/[0.15]"
        fill="none"
      >
        <circle cx="300" cy="300" r="250" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="300" cy="300" r="190" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 8" />
        <ellipse cx="300" cy="300" rx="120" ry="250" stroke="currentColor" strokeWidth="1.2" />
        <line x1="50" y1="300" x2="550" y2="300" stroke="currentColor" strokeWidth="1.1" />
      </motion.svg>
    </div>
  )
}
