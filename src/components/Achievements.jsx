import { useState } from 'react'
import { Award, ImageIcon, X, ZoomIn } from 'lucide-react'
import { certifications } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'

export default function Achievements() {
  const [lightboxImage, setLightboxImage] = useState(null)
  const [lightboxTitle, setLightboxTitle] = useState('')

  function openLightbox(img, title) {
    setLightboxImage(img)
    setLightboxTitle(title)
  }

  function closeLightbox() {
    setLightboxImage(null)
    setLightboxTitle('')
  }

  return (
    <section id="achievements" className="section-pad bg-night-surface/40">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="eyebrow">Certifications</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold max-w-2xl">
            Always learning, always shipping
          </h2>
          <p className="mt-5 text-ink-muted max-w-2xl leading-relaxed">
            Recognition, coursework, and certifications that back up the work.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 3) * 100}>
              <div className="card overflow-hidden h-full flex flex-col">

                {/* Certificate image — full visible, click to open lightbox */}
                {cert.image ? (
                  <div
                    className="relative group cursor-pointer bg-white/[0.03] border-b border-night-border"
                    onClick={() => openLightbox(cert.image, cert.title)}
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="w-full object-contain"
                      style={{ maxHeight: '260px' }}
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center gap-2">
                        <div className="bg-accent-cyan rounded-full p-3">
                          <ZoomIn size={20} className="text-[#1F242D]" />
                        </div>
                        <span className="text-white text-xs font-semibold tracking-wide">View Full Certificate</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-48 w-full border-b border-night-border bg-night-surface/60 flex flex-col items-center justify-center gap-2">
                    <ImageIcon size={22} className="text-ink-faint" />
                    <p className="text-ink-faint text-xs">Certificate image</p>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  <div className="h-10 w-10 rounded-lg bg-accent-cyan flex items-center justify-center mb-4">
                    <Award size={18} className="text-[#1F242D]" />
                  </div>
                  <h3 className="font-display font-semibold text-ink leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-accent-cyan text-xs mt-1.5">{cert.org}</p>
                  <p className="text-ink-muted text-sm mt-3 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-md"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl bg-night-card border border-night-border rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-night-border">
              <h4 className="font-display font-semibold text-ink text-sm sm:text-base truncate pr-4">
                {lightboxTitle}
              </h4>
              <button
                onClick={closeLightbox}
                className="shrink-0 p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Full certificate image */}
            <div className="bg-white/[0.02] flex items-center justify-center p-4 sm:p-6">
              <img
                src={lightboxImage}
                alt={lightboxTitle}
                className="w-full h-auto max-h-[75vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
