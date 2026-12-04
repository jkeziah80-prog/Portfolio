import { motion } from "framer-motion"
import { education } from "../data/content"
import { SectionHeading } from "./SectionHeading"

const ease = [0.22, 1, 0.36, 1] as const

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="relative z-[1] scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="education-heading" index="06 — Education" title="Academic Journey" />
        <ol className="relative space-y-5 border-l border-mint/35 pl-6 sm:pl-8">
          {education.map((item, index) => (
            <motion.li
              key={item.qualification}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className="relative"
            >
              <span
                className={`absolute top-7 -left-[31px] h-3.5 w-3.5 rounded-full sm:-left-[39px] ${
                  item.current ? "bg-lime shadow-[0_0_18px_#B6FF6C]" : "bg-mint shadow-[0_0_14px_#00E6A0]"
                }`}
              />
              <article className="glass card-hover rounded-[1.75rem] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-mint">{item.duration}</p>
                  {item.current ? (
                    <span className="rounded-full bg-lime/15 px-3 py-1 text-xs font-semibold tracking-wide text-lime uppercase">
                      {item.status}
                    </span>
                  ) : (
                    <span className="text-sm text-sage">{item.status}</span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold">{item.qualification}</h3>
                <p className="mt-2 text-sage">{item.institution}</p>
                <p className="mt-5 font-display text-3xl font-bold text-ivory">
                  {item.result}
                  <span className="ml-3 align-middle font-sans text-sm font-medium tracking-normal text-sage">
                    {item.resultLabel}
                  </span>
                </p>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
