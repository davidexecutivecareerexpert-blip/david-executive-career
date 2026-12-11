import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
}

export default function Logo({ className = 'h-12' }: LogoProps) {
  return (
    <motion.div
      initial={{ opacity: 0.7, scale: 0.94, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`relative inline-flex select-none items-center overflow-hidden ${className}`}
    >
      {/* Your Exact Original Logo Image */}
      <img
        src="/logo.png"
        alt="David Executive Career"
        className="h-full w-auto object-contain"
      />

      {/* One-time upward light sweep across the arrow/globe on refresh, then disappears */}
      <motion.span
        aria-hidden="true"
        initial={{ x: '-120%', y: '40%', opacity: 0.85 }}
        animate={{ x: '140%', y: '-40%', opacity: 0 }}
        transition={{ delay: 1.65, duration: 0.9, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
      />
    </motion.div>
  )
}
