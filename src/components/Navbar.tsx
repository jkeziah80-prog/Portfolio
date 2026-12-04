import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { navLinks, profile } from "../data/content"
import { useActiveSection } from "../hooks/useActiveSection"

export function Navbar() {
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 py-3 transition duration-300 sm:px-6 ${
          scrolled || open
            ? "border-b border-line bg-deep/80 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <a href="#home" className="font-display text-xl font-bold tracking-[0.18em] text-ivory">
          {profile.logo}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const current = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={current ? "true" : undefined}
                  className={`relative px-2.5 py-2 text-[13px] font-medium tracking-wide transition xl:px-3 xl:text-sm ${
                    current ? "text-mint" : "text-sage hover:text-ivory"
                  }`}
                >
                  {link.label}
                  {current ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute right-2 bottom-0 left-2 h-px bg-gradient-to-r from-mint to-lime"
                    />
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href={profile.resume}
          download="Keziah-J-Resume.pdf"
          className="hidden rounded-full border border-line bg-mint/10 px-4 py-2 text-sm font-semibold text-mint transition hover:border-mint/50 hover:bg-mint/20 lg:inline-flex"
        >
          Resume
        </a>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-b border-line bg-void/95 px-6 py-6 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 font-display text-2xl ${
                      active === link.id ? "bg-mint/10 text-mint" : "text-ivory"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
