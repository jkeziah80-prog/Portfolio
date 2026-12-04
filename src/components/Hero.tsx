import { motion } from "framer-motion"
import { ArrowUpRight, Braces, Code2, Cpu, Database, Download, Mail } from "lucide-react"
import { profile, skills } from "../data/content"
import { Particles } from "./Particles"

const ease = [0.22, 1, 0.36, 1] as const

const orbitIcons = [
  { Icon: Code2, className: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" },
  { Icon: Database, className: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2" },
  { Icon: Cpu, className: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { Icon: Braces, className: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" },
]

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative overflow-hidden pt-28 pb-8 sm:pt-32">
      <Particles />
      <div className="relative z-[1] mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-mint/10 px-3 py-1.5 text-sm text-mint"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
              <span className="relative h-2 w-2 rounded-full bg-mint" />
            </span>
            Currently Pursuing 2nd Year B.Tech IT
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-6 font-display text-5xl leading-[0.95] font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Building Ideas.
            <span className="gradient-text mt-2 block">Creating Possibilities.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-6 font-display text-2xl text-ivory sm:text-3xl"
          >
            Hi, I&apos;m {profile.name}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease }}
            className="mt-3 text-base font-medium text-lime sm:text-lg"
          >
            2nd Year B.Tech IT Student | Python Developer | Technology Enthusiast
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease }}
            className="mt-5 max-w-xl text-base leading-relaxed text-sage sm:text-lg"
          >
            I am an enthusiastic Information Technology student passionate about programming, problem-solving, and
            exploring emerging technologies. I enjoy transforming ideas into practical projects while continuously
            improving my technical skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-mint to-lime px-6 py-3 text-sm font-semibold text-void shadow-[0_10px_30px_rgba(0,230,160,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,230,160,0.4)]"
            >
              Explore My Work
              <ArrowUpRight size={16} />
            </a>
            <a
              href={profile.resume}
              download="Keziah-J-Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white/5 px-6 py-3 text-sm font-semibold text-ivory backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-mint/50 hover:bg-mint/10"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-mint transition hover:text-lime"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <p className="outline-word pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 font-display text-6xl font-bold tracking-[0.2em] sm:text-7xl">
            VISION
          </p>
          <div className="relative aspect-square">
            <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(0,230,160,0.28),transparent_68%)] blur-2xl" />
            <div className="absolute inset-3 rounded-full border border-dashed border-mint/25" />
            <div className="orbit absolute inset-8 rounded-full border border-mint/30">
              {orbitIcons.map(({ Icon, className }) => (
                <div key={className} className={`absolute ${className}`}>
                  <div className="counter-orbit">
                    <div className="glass grid h-12 w-12 place-items-center rounded-2xl text-mint shadow-[0_0_24px_rgba(0,230,160,0.25)]">
                      <Icon size={18} strokeWidth={1.75} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="glass absolute inset-[22%] grid place-items-center rounded-full text-center">
              <div>
                <p className="font-display text-6xl font-bold sm:text-7xl">
                  <span className="gradient-text">KJ</span>
                </p>
                <p className="mt-2 text-[11px] tracking-[0.28em] text-sage uppercase">Keziah J</p>
                <p className="mt-3 text-xs text-mint">2nd Year · B.Tech IT</p>
              </div>
            </div>
            <div className="float glass absolute top-[8%] -left-2 hidden rounded-2xl px-3 py-2 text-xs text-sage sm:block">
              <span className="text-mint">python</span> · tkinter
            </div>
            <div className="float glass absolute right-0 bottom-[12%] hidden rounded-2xl px-3 py-2 text-xs text-sage [animation-delay:1.4s] sm:block">
              ideas → projects
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-[1] mt-14 overflow-hidden border-y border-line bg-deep/40">
        <div className="marquee-track flex items-center gap-10 py-4 pr-10">
          {[...skills, ...skills].map((skill, index) => (
            <span key={`${skill.name}-${index}`} className="flex items-center gap-10 text-sm tracking-[0.22em] text-sage uppercase">
              {skill.name}
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
