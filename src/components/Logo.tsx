import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
}

export default function Logo({ className = 'h-12' }: LogoProps) {
  return (
    <div className={`relative inline-flex select-none items-center ${className}`}>
      {/* Base Layer: Your Exact Original Logo */}
      <img
        src="/logo.png"
        alt="David Executive Career"
        className="h-full w-auto object-contain"
      />

      {/* Animated Layer 1: Isolates the Earth Ball inside /logo.png, spins it once on refresh, then returns to 0deg */}
      <motion.img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        initial={{ rotate: -360 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          clipPath: 'circle(16% at 52% 33%)',
          transformOrigin: '52% 33%',
        }}
        className="pointer-events-none absolute inset-0 h-full w-auto object-contain"
      />

      {/* Animated Layer 2: Isolates the Upward Arrow tip inside /logo.png, glides it upward on refresh, then locks in place */}
      <motion.img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        initial={{ x: -10, y: 10, opacity: 0.4 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ delay: 0.25, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          clipPath: 'polygon(45% 0%, 82% 0%, 82% 45%, 45% 45%)',
        }}
        className="pointer-events-none absolute inset-0 h-full w-auto object-contain"
      />
    </div>
  )
}
