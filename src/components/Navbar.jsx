import { useEffect, useState } from 'react'
import { Menu, X, FileText } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNav = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-night-surface/95 backdrop-blur-md border-b border-night-border shadow-lg'
          : 'bg-night-surface/80 backdrop-blur-md border-b border-night-border/50'
      }`}
    >
      <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-24 h-16 sm:h-20">
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 group text-left"
          aria-label="Go to home"
        >
          <div className="flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-accent-cyan/15 border border-accent-cyan/40 font-mono font-bold text-xs sm:text-sm text-accent-cyan shadow-glow transition-transform group-hover:scale-105 shrink-0">
            A
          </div>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight bg-gradient-to-r from-accent-cyan via-cyan-200 to-white bg-clip-text text-transparent group-hover:brightness-125 transition-all">
            Areeba<span className="text-accent-cyan">.</span>
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-8 font-mono text-sm">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNav(link.id)}
                className={`relative py-1 transition-colors duration-200 ${
                  active === link.id ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {active === link.id && (
                  <span className="absolute -left-3 text-accent-cyan">▸</span>
                )}
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent-cyan text-[#1F242D] font-bold text-sm px-5 py-2.5 shadow-glow transition-transform hover:scale-[1.03]"
          >
            <FileText size={16} /> Resume
          </a>
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-night-surface border-t border-night-border px-6 py-6 flex flex-col gap-5 font-mono text-sm">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`text-left ${active === link.id ? 'text-accent-cyan' : 'text-ink-muted'}`}
            >
              {link.label}
            </button>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent-cyan text-[#1F242D] font-bold px-5 py-3 shadow-glow"
          >
            <FileText size={16} /> Resume
          </a>
        </div>
      )}
    </header>
  )
}
