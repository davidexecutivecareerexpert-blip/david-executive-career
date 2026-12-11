import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
  showText?: boolean
  dark?: boolean
}

export default function Logo({ className = 'h-12', showText = true, dark = false }: LogoProps) {
  return (
    <motion.div
      whileHover="hover"
      initial="initial"
      animate="animate"
      className={`group inline-flex select-none items-center gap-3 ${dark ? 'text-white' : 'text-ink'} ${className}`}
    >
      {/* Living DC Crest with Rotating Earth Globe & Trajectory Arrow */}
      <div className="relative flex aspect-[1.15/1] h-full items-center justify-center">
        <svg
          viewBox="0 0 220 190"
          className="h-full w-auto overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {/* 1. Continuously Rotating Earth Globe */}
          <motion.g
            style={{ originX: '115px', originY: '86px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="115" cy="86" r="34" stroke="currentColor" strokeWidth="2.4" fill="#FFFFFF" />
            <ellipse cx="115" cy="86" rx="17" ry="34" stroke="currentColor" strokeWidth="1.7" />
            <ellipse cx="115" cy="86" rx="34" ry="13" stroke="currentColor" strokeWidth="1.7" />
            <line x1="81" y1="86" x2="149" y2="86" stroke="currentColor" strokeWidth="1.7" />
            <line x1="115" y1="52" x2="115" y2="120" stroke="currentColor" strokeWidth="1.7" />
          </motion.g>

          {/* 2. Interlocking D & C Monogram */}
          <text
            x="48"
            y="116"
            fill="currentColor"
            fontFamily="Playfair Display, Georgia, serif"
            fontWeight="700"
            fontSize="86"
            letterSpacing="-6"
          >
            DC
          </text>

          {/* 3. Sweeping Upward Career Trajectory Arrow (Animates on Load & Hover) */}
          <motion.g
            variants={{
              initial: { opacity: 0, x: -10, y: 10 },
              animate: {
                opacity: 1,
                x: 0,
                y: 0,
                transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
              },
              hover: {
                x: 3,
                y: -3,
                transition: { duration: 0.3, ease: 'easeOut' },
              },
            }}
          >
            <motion.path
              d="M 52 136 Q 112 114 166 36"
              pathLength={1}
              stroke="currentColor"
              strokeWidth="4.8"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="1"
              initial={{ strokeDashoffset: 1 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
            <polygon points="172,27 151,38 166,49" fill="currentColor" />
          </motion.g>
        </svg>
      </div>

      {/* Authoritative Brand Wordmark */}
      {showText && (
        <div className="flex flex-col text-left leading-none">
          <span className="font-serif text-lg font-bold tracking-[0.14em] text-ink sm:text-xl">
            DAVID
          </span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-charcoal/75 sm:text-[10px]">
            EXECUTIVE CAREER
          </span>
        </div>
      )}
    </motion.div>
  )
}
