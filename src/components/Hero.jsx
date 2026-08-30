import { ArrowRight, Mail, Smartphone, Zap } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import headshotImg from '../assets/headshot.png'

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-20 pb-16 sm:pt-28 sm:pb-20 px-6 sm:px-10 lg:px-24 bg-grad-radial-fade"
    >
      {/* ambient glow orbs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent-cyan/15 blur-[100px] animate-floatSlow" />
      <div className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-accent-cyan/10 blur-[100px]" />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-night-border px-4 py-1.5 text-xs text-ink-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulseDot" />
              {profile.status}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-5 font-display font-bold leading-[1.05] text-4xl sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="text-accent-cyan">
                {profile.name}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-3.5 text-accent-cyan text-sm sm:text-base tracking-wide font-medium">
              {profile.role} · {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-5 text-ink-muted text-base sm:text-lg leading-relaxed max-w-xl">
              {profile.heroSummary}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={() => scrollTo('projects')} className="btn-primary">
                View My Work <ArrowRight size={18} />
              </button>
              <button onClick={() => scrollTo('contact')} className="btn-ghost">
                <Mail size={18} /> Get in Touch
              </button>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <dl className="mt-10 lg:mt-12 grid grid-cols-3 max-w-lg gap-6">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-accent-cyan">
                    {stat.value}
                  </dd>
                  <dd className="text-ink-muted text-xs sm:text-sm mt-1">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Hero Circular Photo Section */}
        <Reveal delay={200}>
          <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80 lg:w-[350px] lg:h-[350px] group flex items-center justify-center">
            {/* Ambient Circular Glow */}
            <div className="absolute -inset-3 rounded-full bg-accent-cyan/25 blur-2xl transition duration-500 group-hover:bg-accent-cyan/40" />
            
            {/* Main Circular Image Frame */}
            <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-accent-cyan via-cyan-400/50 to-night-border shadow-glow w-full h-full">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-night-card border-2 border-night">
                <img
                  src={headshotImg}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Subtle vignette gradient */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-30 pointer-events-none" />
              </div>
            </div>

            {/* Floating Badge 1 - Store Apps */}
            <div className="absolute -bottom-2 -left-2 sm:bottom-1 sm:-left-4 flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-night-card/95 border border-accent-cyan/40 shadow-card backdrop-blur-md animate-floatSlow">
              <div className="h-7 w-7 rounded-lg bg-accent-cyan/15 border border-accent-cyan/30 flex items-center justify-center shrink-0">
                <Smartphone size={14} className="text-accent-cyan" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold text-ink leading-none">Live on Stores</p>
                <p className="text-[10px] text-accent-cyan font-medium leading-none">Play Store & App Store</p>
              </div>
            </div>

            {/* Floating Badge 2 - Shipping Fast with AI Native Tools */}
            <div className="absolute -top-2 -right-2 sm:top-1 sm:-right-4 flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-night-card/95 border border-accent-cyan/40 shadow-card backdrop-blur-md">
              <div className="h-7 w-7 rounded-lg bg-accent-cyan/15 border border-accent-cyan/30 flex items-center justify-center shrink-0">
                <Zap size={14} className="text-accent-cyan" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold text-ink leading-none">Shipping Fast</p>
                <p className="text-[10px] text-accent-cyan font-medium leading-none">with AI Native Tools</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

