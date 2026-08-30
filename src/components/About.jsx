import { GraduationCap } from 'lucide-react'
import { experience, education, profile } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="eyebrow">About Me</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold max-w-2xl">
            Building mobile products that ship
          </h2>
          <div className="card mt-6 p-6 sm:p-8 space-y-4 max-w-2xl">
            {(profile.summaryParagraphs || [profile.summary]).map((p, i) => (
              <p key={i} className="text-ink-muted leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-[1.3fr_1fr] gap-14">
          {/* Experience timeline */}
          <div>
            <Reveal>
              <h3 className="font-display font-semibold text-lg text-ink-muted tracking-wide uppercase text-sm mb-8">
                Work Experience
              </h3>
            </Reveal>
            <ol className="relative border-l border-night-border ml-2 space-y-10">
              {experience.map((job, i) => (
                <Reveal key={job.role} delay={i * 100}>
                  <li className="relative ml-7">
                    <span
                      className={`absolute -left-[35px] mt-1.5 h-3.5 w-3.5 rounded-full ring-4 ring-base ${
                        job.current ? 'bg-accent-cyan' : 'bg-night-border'
                      }`}
                    />
                    <p className="font-mono text-xs text-accent-cyan tracking-wide">
                      {job.period}
                    </p>
                    <h4 className="mt-1.5 font-display font-semibold text-lg text-ink">
                      {job.role}
                    </h4>
                    <p className="text-ink-muted text-sm mb-3">{job.company}</p>
                    <ul className="space-y-2">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-sm text-ink-muted leading-relaxed">
                          <span className="text-accent-cyan mt-1.5 shrink-0">▪</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Education */}
          <div>
            <Reveal>
              <h3 className="font-display font-semibold text-lg text-ink-muted tracking-wide uppercase text-sm mb-8">
                Education
              </h3>
            </Reveal>
            <div className="space-y-5">
              {education.map((edu, i) => (
                <Reveal key={edu.school} delay={i * 100}>
                  <div className="card p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="h-9 w-9 rounded-lg bg-accent-cyan flex items-center justify-center shrink-0">
                        <GraduationCap size={18} className="text-[#1F242D]" />
                      </div>
                      <span className="font-mono text-xs text-accent-cyan text-right shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display font-semibold text-ink">
                      {edu.degree}
                    </h4>
                    <p className="text-ink-muted text-sm mt-1">{edu.school}</p>
                    <p className="text-ink-faint text-xs mt-2 font-mono">{edu.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
