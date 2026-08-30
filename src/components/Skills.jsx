import { skillGroups } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-night-surface/40">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="eyebrow">Skills &amp; Expertise</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold max-w-2xl">
            A focused mobile engineering toolkit
          </h2>
          <p className="mt-5 text-ink-muted max-w-2xl leading-relaxed">
            From cross-platform UI to backend integration — the tools I reach for to take an
            app from idea to the Play Store.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 100}>
              <div className="card p-7 h-full">
                <h3 className="font-display font-semibold text-ink mb-6">{group.title}</h3>
                <div className="space-y-5">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-baseline mb-1.5">
                        <span className="text-sm text-ink">{skill.name}</span>
                        <span className="font-mono text-xs text-ink-faint">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-night-border overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent-cyan transition-[width] duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
