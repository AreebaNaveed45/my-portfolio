import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const { contact } = profile

  const methods = [
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, '')}`,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect with me',
      href: contact.linkedinUrl,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'See my code',
      href: contact.githubUrl,
    },
  ]

  return (
    <section id="contact" className="section-pad">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="eyebrow">Get In Touch</p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold max-w-2xl">
            Let&apos;s build something people actually use
          </h2>
          <p className="mt-4 sm:mt-5 text-ink-muted text-sm sm:text-base max-w-xl leading-relaxed">
            Have a mobile app idea, a role that needs a React Native engineer, or a product
            that needs shipping? I&apos;d love to hear from you.
          </p>
        </Reveal>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {methods.map((m, i) => (
            <Reveal key={m.label} delay={i * 80}>
              <a
                href={m.href}
                target={m.href.startsWith('http') ? '_blank' : undefined}
                rel={m.href.startsWith('http') ? 'noreferrer' : undefined}
                className="card p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4 h-full transition-all duration-300 hover:border-accent-cyan/50 active:scale-[0.99] overflow-hidden"
              >
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-white/[0.04] border border-night-border flex items-center justify-center shrink-0">
                  <m.icon size={19} className="text-accent-cyan" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wide text-ink-faint">
                    {m.label}
                  </p>
                  <p className="text-ink font-semibold text-sm sm:text-base truncate leading-snug">
                    {m.value}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-6 sm:mt-8 card p-6 sm:p-10 bg-grad-radial-fade flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-md">
              <h3 className="font-display font-bold text-xl sm:text-2xl">Based in Pakistan</h3>
              <p className="text-ink-muted text-sm sm:text-base mt-2 leading-relaxed">
                Open to remote roles, on-site opportunities, and freelance mobile projects.
              </p>
            </div>
            <a
              href={`mailto:${contact.email}`}
              className="btn-primary shrink-0 w-full sm:w-auto justify-center"
            >
              Say Hello
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
