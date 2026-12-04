import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect } from "react"

export function Spotlight() {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const left = useSpring(x, { stiffness: 70, damping: 22, mass: 0.4 })
  const top = useSpring(y, { stiffness: 70, damping: 22, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return

    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [x, y])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[3] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left,
        top,
        background: "radial-gradient(circle, rgba(0,230,160,0.16), rgba(182,255,108,0.05) 36%, transparent 68%)",
      }}
    />
  )
}
