import { profile } from '../data/portfolioData.js'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-night-border px-6 sm:px-10 lg:px-24 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink-faint font-mono">
        <p>© {year} {profile.name}. Built with React &amp; Tailwind CSS.</p>
        <button onClick={scrollTop} className="hover:text-accent-cyan transition-colors">
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
