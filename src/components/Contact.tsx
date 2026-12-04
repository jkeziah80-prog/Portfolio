import { Download, Mail, MapPin, Phone, Send } from "lucide-react"
import { useState, type FormEvent } from "react"
import { profile } from "../data/content"
import { Reveal, SectionHeading } from "./SectionHeading"

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.22 8.5h4.56V24H.22V8.5zM8.34 8.5h4.37v2.12h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.48 3.04 5.48 7v8.76h-4.56v-7.76c0-1.85-.03-4.23-2.58-4.23-2.58 0-2.98 2.01-2.98 4.09V24H8.34V8.5z" />
    </svg>
  )
}

const fieldClass =
  "w-full rounded-2xl border border-line bg-void/70 px-4 py-3 text-ivory outline-none transition placeholder:text-sage/70 focus:border-mint"

export function Contact() {
  const [note, setNote] = useState("")

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const subject = String(data.get("subject") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setNote("Your email app should open with this message ready to send. Nothing is stored on this website.")
    form.reset()
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative z-[1] scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="contact-heading"
          index="07 — Contact"
          title="Let's Connect"
          subtitle="Have an idea or an opportunity? Let's connect and create something meaningful."
        />
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a href={profile.phoneHref} className="glass card-hover rounded-3xl p-5">
              <Phone className="text-mint" size={18} />
              <p className="mt-4 text-xs tracking-[0.18em] text-sage uppercase">Phone</p>
              <p className="mt-1 font-display text-xl">{profile.phone}</p>
            </a>
            <a href={`mailto:${profile.email}`} className="glass card-hover rounded-3xl p-5">
              <Mail className="text-mint" size={18} />
              <p className="mt-4 text-xs tracking-[0.18em] text-sage uppercase">Email</p>
              <p className="mt-1 font-display text-lg break-all">{profile.email}</p>
            </a>
            <div className="glass rounded-3xl p-5 sm:col-span-2 lg:col-span-1">
              <MapPin className="text-mint" size={18} />
              <p className="mt-4 text-xs tracking-[0.18em] text-sage uppercase">Location</p>
              <p className="mt-1 font-display text-xl">{profile.location}</p>
            </div>
            <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-mint to-lime px-5 py-3 text-sm font-semibold text-void"
              >
                <LinkedInIcon />
                LinkedIn Profile
              </a>
              <a
                href={profile.resume}
                download="Keziah-J-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-ivory transition hover:border-mint/50 hover:bg-mint/10"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} className="glass rounded-[1.75rem] p-6 sm:p-8" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-sage">
                  Name
                  <input className={`${fieldClass} mt-2`} name="name" type="text" required autoComplete="name" />
                </label>
                <label className="block text-sm text-sage">
                  Email
                  <input className={`${fieldClass} mt-2`} name="email" type="email" required autoComplete="email" />
                </label>
              </div>
              <label className="mt-4 block text-sm text-sage">
                Subject
                <input className={`${fieldClass} mt-2`} name="subject" type="text" required />
              </label>
              <label className="mt-4 block text-sm text-sage">
                Message
                <textarea className={`${fieldClass} mt-2 min-h-36 resize-y`} name="message" required />
              </label>
              <button
                type="submit"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-mint to-lime px-6 py-3 text-sm font-semibold text-void transition hover:-translate-y-0.5"
              >
                <Send size={16} />
                Send Message
              </button>
              <p className="mt-4 text-sm leading-relaxed text-sage">
                {note ||
                  "This form opens your email app with the message addressed to Keziah. A hosted inbox is not connected."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
