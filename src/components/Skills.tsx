import { motion } from "framer-motion"
import { skills } from "../data/content"
import { SectionHeading } from "./SectionHeading"

const ease = [0.22, 1, 0.36, 1] as const

const marks = ["C", "Py", "Jv", "SQL", "Cv"]

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative z-[1] scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="skills-heading" index="02 — Skills" title="My Technical Skills" />
        <motion.ul
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {skills.map((skill, index) => (
            <motion.li
              key={skill.name}
              variants={{
                hidden: { opacity: 0, y: 22 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
              }}
            >
              <article className="glass card-hover group relative h-full overflow-hidden rounded-3xl p-6">
                <div className="pointer-events-none absolute -top-10 -right-8 h-28 w-28 rounded-full bg-mint/10 blur-2xl transition group-hover:bg-mint/20" />
                <div className="relative mb-10 grid h-14 w-14 place-items-center rounded-2xl border border-line bg-void/60 font-display text-lg font-bold text-mint shadow-[0_0_0_0_rgba(0,230,160,0.0)] transition duration-300 group-hover:shadow-[0_0_28px_rgba(0,230,160,0.28)]">
                  {marks[index]}
                </div>
                <h3 className="relative font-display text-xl font-semibold">{skill.name}</h3>
                <p className="relative mt-2 text-sm text-sage">{skill.kind}</p>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
