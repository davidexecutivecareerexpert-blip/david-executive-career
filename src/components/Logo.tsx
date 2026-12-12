import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
  animateInterval?: boolean
}

export default function Logo({ className = 'h-12', animateInterval = false }: LogoProps) {
  if (!animateInterval) {
    return (
      <div className={`relative inline-flex select-none items-center ${className}`}>
        <img src="/logo.png" alt="David Executive Career" className="h-full w-auto object-contain" />
      </div>
    )
  }

  return (
    <div className={`relative inline-flex select-none items-center ${className}`}>
      <img
        src="/logo.png"
        alt="David Executive Career"
        className="h-full w-auto object-contain"
      />

      <motion.img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        initial={{ rotate: -360 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          clipPath: 'circle(6.8% at 29.8% 57.5%)',
          transformOrigin: '29.8% 57.5%',
        }}
        className="pointer-events-none absolute inset-0 h-full w-auto object-contain"
      />

      <motion.img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        initial={{ x: -14, y: 10, opacity: 0.2 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 1.15, repeat: Infinity, repeatDelay: 1.65, ease: [0.16, 1, 0.3, 1] }}
        style={{
          clipPath: 'polygon(31% 0%, 40% 0%, 40% 26%, 31% 26%)',
        }}
        className="pointer-events-none absolute inset-0 h-full w-auto object-contain"
      />
    </div>
  )
}
