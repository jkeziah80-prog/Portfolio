import { motion } from "framer-motion"
import type { ReactNode } from "react"

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  index,
  title,
  subtitle,
  id,
}: {
  index: string
  title: string
  subtitle?: string
  id: string
}) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <p className="mb-3 font-display text-xs font-semibold tracking-[0.32em] text-mint uppercase">
        {index}
      </p>
      <h2 id={id} className="font-display text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sage">{subtitle}</p> : null}
    </Reveal>
  )
}
