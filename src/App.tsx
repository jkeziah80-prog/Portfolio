import { AnimatePresence, MotionConfig } from "framer-motion"
import { useState } from "react"
import { About } from "./components/About"
import { BackToTop } from "./components/BackToTop"
import { Backdrop } from "./components/Backdrop"
import { Certifications } from "./components/Certifications"
import { Contact } from "./components/Contact"
import { Education } from "./components/Education"
import { Experience } from "./components/Experience"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { Loader } from "./components/Loader"
import { Navbar } from "./components/Navbar"
import { Projects } from "./components/Projects"
import { Skills } from "./components/Skills"
import { Spotlight } from "./components/Spotlight"

export default function App() {
  const [booting, setBooting] = useState(true)

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AnimatePresence>{booting ? <Loader onDone={() => setBooting(false)} /> : null}</AnimatePresence>
      <Backdrop />
      <Spotlight />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
