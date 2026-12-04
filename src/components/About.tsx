import { motion, useInView } from "framer-motion"
import { Award, BadgeCheck, Briefcase, GraduationCap } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Reveal, SectionHeading } from "./SectionHeading"

const ease = [0.22, 1, 0.36, 1] as const

function useCount(target: number, active: boolean, decimals = 0) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setValue(target)
      return
    }
    const start = performance.now()
    const duration = 1100
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      setValue(target * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target])

  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString()
}

function StatCard({
  icon,
  figure,
  label,
  detail,
  delay,
}: {
  icon: ReactNode
  figure: string
  label: string
  detail: string
  delay: number
}) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
      }}
      transition={{ delay }}
      className="glass card-hover shine rounded-3xl p-6"
    >
      <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-mint/10 text-mint ring-1 ring-mint/30">
        {icon}
      </div>
      <p className="font-display text-4xl font-bold text-ivory">{figure}</p>
      <h3 className="mt-3 font-display text-lg font-semibold text-ivory">{label}</h3>
      <p className="mt-2 text-sm leading-relaxed text-sage">{detail}</p>
    </motion.article>
  )
}

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const cgpa = useCount(9.21, inView, 2)
  const certs = useCount(5, inView)

  return (
    <section id="about" aria-labelledby="about-heading" className="relative z-[1] scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="about-heading"
          index="01 — About"
          title="About Me"
          subtitle="Passionate About Technology. Driven By Innovation."
        />
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="glass rounded-[2rem] p-7 sm:p-9">
              <p className="text-base leading-8 text-sage sm:text-lg">
                I am currently pursuing my 2nd Year B.Tech in Information Technology at Panimalar Engineering College
                (2025–2029). I have a strong academic foundation and foundational knowledge of C, Python, Java, and SQL.
                I completed a Python internship at InternPe and developed practical projects using Python. I am
                passionate about learning emerging technologies, improving my programming skills, and building
                innovative solutions.
              </p>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs tracking-[0.18em] text-mint uppercase">Status</dt>
                  <dd className="mt-1 text-ivory">Currently pursuing 2nd year</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.18em] text-mint uppercase">Focus</dt>
                  <dd className="mt-1 text-ivory">Python & practical projects</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <motion.div
            ref={ref}
            className="grid gap-4 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            <StatCard
              icon={<GraduationCap size={20} />}
              figure="2nd"
              label="2nd Year B.Tech IT Student"
              detail="Panimalar Engineering College, 2025–2029."
              delay={0}
            />
            <StatCard
              icon={<Award size={20} />}
              figure={cgpa}
              label="9.21 First Year CGPA"
              detail="First-year academic result at Panimalar Engineering College."
              delay={0.05}
            />
            <StatCard
              icon={<Briefcase size={20} />}
              figure="Intern"
              label="Python Internship Experience"
              detail="InternPe · 25 May 2026 – 8 June 2026."
              delay={0.1}
            />
            <StatCard
              icon={<BadgeCheck size={20} />}
              figure={certs}
              label="5 Certifications"
              detail="NPTEL, Infosys Springboard, Oracle, and CII (HP)."
              delay={0.15}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
