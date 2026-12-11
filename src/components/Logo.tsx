import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
}

export default function Logo({ className = 'h-12' }: LogoProps) {
  return (
    <div className={`relative inline-flex select-none items-center ${className}`}>
      {/* Your Exact Original Logo — 100% untouched, zero letters spinning */}
      <img
        src="/logo.png"
        alt="David Executive Career"
        className="h-full w-auto object-contain"
      />

      {/* Precision Transparent Motion Overlay for Earth Ball & Arrow ONLY (plays on refresh, then fades cleanly into static logo) */}
      <motion.svg
        viewBox="0 0 1459 418"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 1.85, duration: 0.45, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 h-full w-auto"
        fill="none"
        aria-hidden="true"
      >
        {/* 1. Spinning Earth Ball ONLY (positioned over the globe inside DC) */}
        <motion.g
          style={{ originX: '230px', originY: '180px' }}
          initial={{ rotate: -360, scale: 0.85 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <circle cx="230" cy="180" r="62" stroke="#0A0A0A" strokeWidth="4" fill="#FFFFFF" />
          <ellipse cx="230" cy="180" rx="31" ry="62" stroke="#0A0A0A" strokeWidth="3" />
          <ellipse cx="230" cy="180" rx="62" ry="24" stroke="#0A0A0A" strokeWidth="3" />
          <line x1="168" y1="180" x2="292" y2="180" stroke="#0A0A0A" strokeWidth="3" />
          <line x1="230" y1="118" x2="230" y2="242" stroke="#0A0A0A" strokeWidth="3" />
        </motion.g>

        {/* 2. Sweeping Upward Career Trajectory Arrow ONLY */}
        <motion.g
          initial={{ x: -28, y: 28, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ delay: 0.25, duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.path
            d="M 105 295 Q 230 245 345 78"
            pathLength={1}
            stroke="#0A0A0A"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ delay: 0.25, duration: 1.0, ease: 'easeOut' }}
          />
          <polygon points="360,56 316,80 348,104" fill="#0A0A0A" />
        </motion.g>
      </motion.svg>
    </div>
  )
}
