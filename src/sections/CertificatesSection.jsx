import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const institution = 'Technological Institute of the Philippines – Manila, College of Computer Studies'

const certificates = [
  { id: 'ssdlc', title: 'Secure Software Development Life Cycle (SSDLC)', date: 'September 4, 2026', category: 'Technical Seminars', file: 'SSDLC_Certificate.png' },
  { id: 'robotic-press', title: 'Robotic Press Automation', date: 'August 28, 2026', category: 'Technical Seminars', file: 'Robotic-Press-Automation_Certificate.png' },
  { id: 'project-management', title: 'Project Management', date: 'July 31, 2026', category: 'Professional Development', file: 'Project-Management_Certificate.png' },
  { id: 'big-data', title: 'Big Data', date: 'August 7, 2026', category: 'Technical Seminars', file: 'Big-Data_Certificate.png' },
  { id: 'blockchain', title: 'Blockchain Technology', date: 'September 25, 2026', category: 'Technical Seminars', file: 'Blockchain_Certificate.png' },
  { id: 'logrhythm', title: 'LogRythym', date: 'September 11, 2026', category: 'Technical Seminars', file: 'LogRythym_Certificate.png' },
  { id: 'react-spring', title: 'Basic React and Spring Boot', date: 'September 18, 2026', category: 'Technical Seminars', file: 'Basic-React-and-Spring-Boot_Certificate.png' },
  { id: 'empathy-design', title: 'Empathy Driven Design', date: 'October 9, 2026', category: 'Professional Development', file: 'Empathy-Driven-Design_Certificate.png' },
  { id: 'data-science', title: 'Data Science', date: 'October 16, 2026', category: 'Technical Seminars', file: 'Data-Science_Certificate.png' },
  { id: 'generative-ai', title: 'Generative AI', date: 'October 23, 2026', category: 'Technical Seminars', file: 'Gen-AI_Certificate.png' },
  { id: 'iot-organizer', title: 'IoT Devices Seminar – Lead Event Organizer', date: 'October 23, 2026', category: 'Leadership & Recognition', file: 'IoT-Devices_Certificate.png' },
]

const categories = ['All', 'Technical Seminars', 'Professional Development', 'Leadership & Recognition']

function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const base = `${import.meta.env.BASE_URL}images/certificates/`
  const visibleCertificates = certificates.filter((item) =>
    activeCategory === 'All' || item.category === activeCategory,
  )

  useEffect(() => {
    if (!selected) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event) {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  function openPreview(certificate, file = certificate.file) {
    setSelected({ certificate, file })
  }

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="scroll-mt-32 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Certificates &amp; Recognition</p>
          <h2 id="certificates-title" className="mt-3 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
            Learning, Growth &amp; Recognition.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            A record of technical seminars, professional development, and leadership experiences.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap gap-2" aria-label="Filter certificates by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${activeCategory === category ? 'border-accent bg-accent text-accent-foreground' : 'border-border bg-surface text-muted hover:bg-surface-subtle hover:text-foreground'}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCertificates.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-card border border-border bg-surface">
              <button
                type="button"
                onClick={() => openPreview(item)}
                aria-label={`View certificate: ${item.title}`}
                className="group block w-full bg-surface-subtle p-3 text-left"
              >
                <img
                  src={`${base}${item.file}`}
                  alt={`Certificate: ${item.title}`}
                  loading="lazy"
                  className="aspect-[1.414/1] w-full rounded-lg object-contain transition-transform group-hover:scale-[1.01]"
                />
              </button>
              <div className="p-5">
                <span className="inline-flex rounded-full bg-accent-subtle px-3 py-1 text-xs font-medium text-accent">{item.category}</span>
                <h3 className="mt-3 font-heading text-lg font-semibold leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-5 text-muted">{institution}</p>
                <p className="mt-3 text-sm font-medium text-accent">{item.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="presentation"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-8"
        >
          <div role="dialog" aria-modal="true" aria-label={`${selected.certificate.title} certificate preview`} className="relative flex max-h-full w-full max-w-5xl flex-col items-center">
            <button type="button" onClick={() => setSelected(null)} aria-label="Close certificate preview" className="absolute -top-1 right-0 z-10 inline-flex size-11 items-center justify-center rounded-full bg-surface text-foreground shadow-lg sm:-right-1 sm:-top-12">
              <X aria-hidden="true" size={20} />
            </button>
            <img src={`${base}${selected.file}`} alt={`Full certificate: ${selected.certificate.title}`} className="max-h-[calc(100vh-2rem)] max-w-full rounded-lg object-contain sm:max-h-[calc(100vh-7rem)]" />
            <p className="mt-3 text-center text-sm font-medium text-white">{selected.certificate.title}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default CertificatesSection
