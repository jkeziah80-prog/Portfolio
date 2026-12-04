import { motion } from "framer-motion"
import { Award, BadgeCheck, BookOpen, Cpu, Sparkles } from "lucide-react"
import type { ReactNode } from "react"
import { certifications } from "../data/content"
import { SectionHeading } from "./SectionHeading"

const ease = [0.22, 1, 0.36, 1] as const

const icons: ReactNode[] = [
  <BookOpen key="book" size={22} />,
  <BadgeCheck key="badge" size={22} />,
  <Award key="award" size={22} />,
  <Cpu key="cpu" size={22} />,
  <Sparkles key="spark" size={22} />,
]

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative z-[1] scroll-mt-24 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="certifications-heading" index="05 — Credentials" title="Certifications & Achievements" />
        <motion.ul
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {certifications.map((item, index) => (
            <motion.li
              key={item.name}
              variants={{
                hidden: { opacity: 0, y: 22 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
              }}
              className={index === 3 ? "xl:col-span-2" : undefined}
            >
              <article className="glass card-hover flex h-full gap-4 rounded-3xl p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint/10 text-mint ring-1 ring-mint/30">
                  {icons[index]}
                </div>
                <div>
                  <p className="text-xs tracking-[0.18em] text-mint uppercase">{item.issuer}</p>
                  <h3 className="mt-2 font-display text-lg leading-snug font-semibold">{item.name}</h3>
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
