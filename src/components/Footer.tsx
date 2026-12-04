import { navLinks, profile } from "../data/content"

export function Footer() {
  return (
    <footer className="relative z-[1] border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-3xl font-bold tracking-[0.16em]">{profile.logo}</p>
            <p className="mt-3 max-w-sm text-sage">
              2nd year B.Tech Information Technology student building practical ideas with code.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-sage sm:grid-cols-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a className="transition hover:text-mint" href={`#${link.id}`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-sage sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  )
}
