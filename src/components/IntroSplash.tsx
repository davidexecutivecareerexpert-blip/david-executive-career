import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

let hasPlayedOnLoad = false

export default function IntroSplash() {
  const [visible, setVisible] = useState(() => !hasPlayedOnLoad)

  useEffect(() => {
    if (!visible) return
    hasPlayedOnLoad = true
    const timer = setTimeout(() => setVisible(false), 1900)
    return () => clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FAFAFA]"
        >
          <Logo className="h-28 sm:h-36" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
