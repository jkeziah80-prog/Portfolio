import { motion } from "framer-motion"
import { projects } from "../data/content"
import { SectionHeading } from "./SectionHeading"

const ease = [0.22, 1, 0.36, 1] as const

function ClockArt() {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="clockGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00E6A0" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#B6FF6C" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <rect width="640" height="320" fill="url(#clockGlow)" />
      <circle cx="500" cy="70" r="70" fill="none" stroke="#00E6A0" strokeOpacity="0.25" />
      <circle cx="120" cy="250" r="46" fill="none" stroke="#B6FF6C" strokeOpacity="0.25" />
      <text x="48" y="180" fill="#F5FFF9" fontFamily="Syne, sans-serif" fontSize="72" fontWeight="700">
        10:24
      </text>
      <text x="318" y="180" fill="#00E6A0" fontFamily="Outfit, sans-serif" fontSize="42">
        :08
      </text>
      <text x="48" y="230" fill="#A3B8AC" fontFamily="Outfit, sans-serif" fontSize="18" letterSpacing="4">
        PYTHON · TKINTER
      </text>
    </svg>
  )
}

function GameArt() {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0B241B" />
      <g stroke="#00E6A0" strokeOpacity="0.45" strokeWidth="3">
        <path d="M230 70 V250 M410 70 V250 M150 130 H490 M150 190 H490" />
      </g>
      <path d="M175 90 L210 125 M210 90 L175 125" stroke="#B6FF6C" strokeWidth="6" strokeLinecap="round" />
      <circle cx="320" cy="160" r="22" fill="none" stroke="#00E6A0" strokeWidth="6" />
      <path d="M430 210 L465 245 M465 210 L430 245" stroke="#F5FFF9" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

function IotArt() {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0B241B" />
      <path d="M80 220 C160 220 180 120 260 120 S380 230 500 160" fill="none" stroke="#00E6A0" strokeOpacity="0.55" strokeWidth="2" />
      <circle cx="80" cy="220" r="8" fill="#00E6A0" />
      <circle cx="260" cy="120" r="8" fill="#B6FF6C" />
      <circle cx="500" cy="160" r="8" fill="#00E6A0" />
      <path d="M300 250 C300 190 360 190 360 150 C360 120 330 110 330 110 C330 110 390 120 390 160 C390 210 340 230 340 260 Z" fill="#102D22" stroke="#00E6A0" strokeOpacity="0.7" />
      <path d="M470 230 C490 200 530 210 520 250 C500 270 470 260 470 230 Z" fill="none" stroke="#B6FF6C" strokeWidth="2" />
      <path d="M180 250 V200" stroke="#A3B8AC" strokeOpacity="0.5" />
      <circle cx="180" cy="188" r="10" fill="none" stroke="#00E6A0" />
    </svg>
  )
}

const art = [ClockArt, GameArt, IotArt]

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative z-[1] scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="projects-heading" index="04 — Projects" title="Projects That Reflect My Skills" />
        <motion.div
          className="grid gap-5 lg:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {projects.map((project, index) => {
            const Art = art[index]
            return (
              <motion.article
                key={project.name}
                variants={{
                  hidden: { opacity: 0, y: 26 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
                }}
                className={`glass card-hover shine flex flex-col rounded-[1.75rem] ${index === 0 ? "lg:col-span-2 lg:grid lg:grid-cols-[1.1fr_0.9fr]" : ""}`}
              >
                <div
                  className={`min-h-52 overflow-hidden bg-deep ${
                    index === 0
                      ? "border-b border-line lg:min-h-full lg:border-r lg:border-b-0"
                      : "border-b border-line"
                  }`}
                >
                  <Art />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs tracking-[0.22em] text-mint uppercase">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold">{project.name}</h3>
                  <p className="mt-3 leading-relaxed text-sage">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="rounded-full border border-line bg-mint/10 px-3 py-1 text-xs text-mint">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
