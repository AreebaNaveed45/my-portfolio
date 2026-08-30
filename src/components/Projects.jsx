import { useState } from 'react'
import { ArrowUpRight, Smartphone, X } from 'lucide-react'
import { projects, profile } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <section id="projects" className="section-pad">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="eyebrow">Featured Work</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold max-w-2xl">
            Real apps, built end to end
          </h2>
          <p className="mt-5 text-ink-muted max-w-2xl leading-relaxed">
            A selection of mobile and full-stack products I&apos;ve designed, built, and shipped —
            from field-ops tools to an AI-powered air-quality platform.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 100}>
              <article
                id={i === 0 ? 'first-project' : undefined}
                className="card p-7 h-full flex flex-col transition-colors duration-300 hover:border-accent-cyan/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="h-11 w-11 rounded-xl bg-white/[0.04] border border-night-border flex items-center justify-center shrink-0">
                    <Smartphone size={20} className="text-accent-cyan" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wide text-ink-faint border border-night-border rounded-full px-3 py-1">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-5 font-display font-semibold text-xl text-ink">
                  {project.name}
                </h3>
                <p className="text-accent-cyan text-xs font-mono mt-1">{project.tag}</p>
                <p className="mt-3 text-ink-muted text-sm leading-relaxed">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm text-ink-muted leading-relaxed">
                      <span className="text-accent-cyan mt-1.5 shrink-0">▪</span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] rounded-full border border-night-border px-3 py-1 text-ink-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4">
                  {project.videoUrl ? (
                    <button
                      onClick={() => setActiveVideo(project.videoUrl)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan hover:gap-2.5 transition-all duration-200 cursor-pointer"
                    >
                      View Project <ArrowUpRight size={16} />
                    </button>
                  ) : project.scrollToFirst ? (
                    <button
                      onClick={() =>
                        document.getElementById('first-project')?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan hover:gap-2.5 transition-all duration-200 cursor-pointer"
                    >
                      View Project <ArrowUpRight size={16} />
                    </button>
                  ) : (
                    <a
                      href={project.playStoreUrl || profile.contact.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan hover:gap-2.5 transition-all duration-200"
                    >
                      {project.playStoreUrl ? 'View on Play Store' : 'View Project'} <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-4xl bg-night-card border border-night-border rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-night-border">
              <h4 className="font-display font-semibold text-ink text-sm sm:text-base">
                BreatheSafe — View Project
              </h4>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1 rounded-lg text-ink-muted hover:text-ink hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="aspect-video w-full bg-black flex items-center justify-center">
              <video
                src={activeVideo}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
