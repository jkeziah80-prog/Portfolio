import { useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  r: number
  speed: number
  alpha: number
}

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const context = canvas.getContext("2d")
    if (!context) return

    let width = 0
    let height = 0
    let frame = 0
    const particles: Particle[] = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.7 + 0.4,
      speed: Math.random() * 0.00028 + 0.00008,
      alpha: Math.random() * 0.45 + 0.12,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = Math.max(1, width * dpr)
      canvas.height = Math.max(1, height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      for (const particle of particles) {
        particle.y -= particle.speed
        if (particle.y < 0) particle.y = 1
        context.beginPath()
        context.fillStyle = `rgba(0, 230, 160, ${particle.alpha})`
        context.arc(particle.x * width, particle.y * height, particle.r, 0, Math.PI * 2)
        context.fill()
      }
      frame = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener("resize", resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
