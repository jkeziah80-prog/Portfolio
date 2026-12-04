import { motion } from "framer-motion"
import { useEffect } from "react"

export function Loader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timeout = window.setTimeout(onDone, reduce ? 200 : 1500)
    return () => window.clearTimeout(timeout)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-void"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="relative grid h-24 w-24 place-items-center">
        <span className="absolute inset-0 rounded-full border border-line" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-mint" />
        <span className="absolute inset-3 rounded-full border border-lime/30" />
        <span className="font-display text-lg font-bold text-mint">KJ</span>
      </div>
      <p className="mt-8 font-display text-xl tracking-[0.42em] text-ivory">KEZIAH</p>
      <div className="mt-6 h-px w-44 overflow-hidden bg-line">
        <div className="loader-bar h-full w-full bg-gradient-to-r from-mint to-lime" />
      </div>
    </motion.div>
  )
}
