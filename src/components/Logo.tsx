import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
}

export default function Logo({ className = 'h-12' }: LogoProps) {
  return (
    <div className={`relative inline-flex select-none items-center ${className}`}>
      {/* Base Layer: Your Exact Original Logo (100% untouched) */}
      <img
        src="/logo.png"
        alt="David Executive Career"
        className="h-full w-auto object-contain"
      />

      {/* Layer 1: Isolates ONLY your real Earth globe inside the C hollow, spins once on refresh, then returns to 0deg */}
      <motion.img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        initial={{ rotate: -360 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          clipPath: 'circle(6.8% at 29.8% 57.5%)',
          transformOrigin: '29.8% 57.5%',
        }}
        className="pointer-events-none absolute inset-0 h-full w-auto object-contain"
      />

      {/* Layer 2: Isolates ONLY your real Arrow tip above the C, sweeps upward on refresh, then locks in place */}
      <motion.img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        initial={{ x: -14, y: 10, opacity: 0.2 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        style={{
          clipPath: 'polygon(31% 0%, 40% 0%, 40% 26%, 31% 26%)',
        }}
        className="pointer-events-none absolute inset-0 h-full w-auto object-contain"
      />
    </div>
  )
}
