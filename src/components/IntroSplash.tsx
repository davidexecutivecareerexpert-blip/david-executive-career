import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

let hasPlayedOnLoad = false

export default function IntroSplash() {
  const [visible, setVisible] = useState(() => !hasPlayedOnLoad)

  useEffect(() => {
    if (!visible) return
    hasPlayedOnLoad = true
    const timer = setTimeout(() => setVisible(false), 3000)
    return () => clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAFAFA]"
        >
          {/* Outer subtle architectural ring */}
          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            viewBox="0 0 320 320"
            className="absolute h-80 w-80 text-charcoal/[0.08]"
            fill="none"
          >
            <circle cx="160" cy="160" r="145" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
          </motion.svg>

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Animated DC Crest + Rotating Earth Globe + Launching Career Arrow */}
            <div className="relative flex h-40 w-44 items-center justify-center">
              <svg viewBox="0 0 220 190" className="h-full w-full overflow-visible" fill="none">
                {/* 1. Spinning Earth Globe */}
                <motion.g
                  style={{ originX: '115px', originY: '86px' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                >
                  <circle cx="115" cy="86" r="34" stroke="#0A0A0A" strokeWidth="2.2" fill="#FFFFFF" />
                  <ellipse cx="115" cy="86" rx="17" ry="34" stroke="#0A0A0A" strokeWidth="1.6" />
                  <ellipse cx="115" cy="86" rx="34" ry="13" stroke="#0A0A0A" strokeWidth="1.6" />
                  <line x1="81" y1="86" x2="149" y2="86" stroke="#0A0A0A" strokeWidth="1.6" />
                  <line x1="115" y1="52" x2="115" y2="120" stroke="#0A0A0A" strokeWidth="1.6" />
                </motion.g>

                {/* 2. Authoritative Interlocking D & C Monogram */}
                <motion.text
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  x="48"
                  y="116"
                  fill="#0A0A0A"
                  fontFamily="Playfair Display, Georgia, serif"
                  fontWeight="700"
                  fontSize="86"
                  letterSpacing="-6"
                >
                  DC
                </motion.text>

                {/* 3. Upward Career Trajectory Arrow (Sweeps Upward Across Crest) */}
                <motion.g
                  initial={{ opacity: 0, x: -24, y: 24 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.path
                    d="M 52 136 Q 112 114 166 36"
                    pathLength={1}
                    stroke="#0A0A0A"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="1"
                    initial={{ strokeDashoffset: 1 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ delay: 0.35, duration: 0.85, ease: 'easeOut' }}
                  />
                  {/* Arrowhead */}
                  <motion.polygon
                    points="172,27 151,38 166,49"
                    fill="#0A0A0A"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.95, duration: 0.3 }}
                  />
                </motion.g>
              </svg>
            </div>

            {/* Brand Wordmark */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.65 }}
              className="mt-2"
            >
              <div className="font-serif text-3xl font-bold tracking-[0.14em] text-ink sm:text-4xl">
                DAVID
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-[0.34em] text-charcoal/80">
                EXECUTIVE CAREER
              </div>
            </motion.div>

            {/* Animated architectural progress hairline */}
            <div className="mt-6 h-[1.5px] w-48 overflow-hidden rounded-full bg-hairline">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 2.3, ease: 'easeInOut' }}
                className="h-full w-full bg-ink"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
