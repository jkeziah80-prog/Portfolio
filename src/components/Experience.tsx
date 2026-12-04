import { motion } from "framer-motion"
import { Building2, Calendar } from "lucide-react"
import { experience } from "../data/content"
import { Reveal, SectionHeading } from "./SectionHeading"

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative z-[1] scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="experience-heading" index="03 — Experience" title="Experience" />
        <div className="relative max-w-3xl pl-8">
          <div className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-mint via-mint/50 to-transparent shadow-[0_0_12px_rgba(0,230,160,0.7)]" />
          <Reveal>
            <article className="relative">
              <span className="absolute top-8 -left-8 grid h-3.5 w-3.5 place-items-center">
                <span className="h-3.5 w-3.5 rounded-full bg-mint shadow-[0_0_16px_#00E6A0]" />
              </span>
              <div className="glass card-hover rounded-[1.75rem] p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-mint/10 px-3 py-1 text-sm text-mint">
                    <Calendar size={14} />
                    {experience.duration}
                  </span>
                </div>
                <div className="mt-5 flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint/10 text-mint ring-1 ring-mint/30">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold">{experience.role}</h3>
                    <p className="mt-1 text-lime">{experience.organization}</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3">
                  {experience.responsibilities.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + index * 0.08 }}
                      className="flex gap-3 text-sage"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
