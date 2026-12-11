import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

let hasPlayedOnLoad = false

export default function IntroSplash() {
  const [visible, setVisible] = useState(() => !hasPlayedOnLoad)

  useEffect(() => {
    if (!visible) return
    hasPlayedOnLoad = true
    const timer = setTimeout(() => setVisible(false), 1850)
    return () => clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FAFAFA]"
        >
          {/* Subtle orbital ring echoing the globe inside your logo */}
          <motion.div
            initial={{ rotate: -25, scale: 0.85, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-64 w-64 rounded-full border border-dashed border-charcoal/15 sm:h-72 sm:w-72"
          />

          {/* Your Exact Original Logo: animates in, then locks cleanly to normal upright position */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 14, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 overflow-hidden px-6"
          >
            <img
              src="/logo.png"
              alt="David Executive Career"
              className="h-28 w-auto object-contain sm:h-36"
            />

            {/* Upward arrow trajectory light sweep */}
            <motion.span
              aria-hidden="true"
              initial={{ x: '-120%', y: '40%', opacity: 0.9 }}
              animate={{ x: '140%', y: '-40%', opacity: 0 }}
              transition={{ delay: 0.45, duration: 0.85, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/85 to-transparent"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
