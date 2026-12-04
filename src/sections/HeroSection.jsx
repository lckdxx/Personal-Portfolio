import { ArrowDown, ArrowRight, BriefcaseBusiness, Download } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import Button from '../components/ui/Button.jsx'

function HeroSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="scroll-mt-32 border-b border-border"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
        className="mx-auto flex min-h-[min(76vh,760px)] max-w-6xl flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="max-w-5xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:mb-6 sm:text-sm">
            Hybrid IT Professional / IT Intern
          </p>
          <h1
            id="hero-title"
            className="max-w-5xl font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-6xl lg:text-7xl"
          >
            Bridging IT support, security, and software development.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-muted sm:mt-7 sm:text-lg sm:leading-8">
            I'm Jaycee Thea L. Guarino, a fourth-year BS Information Technology
            student seeking an IT internship. My studies and projects have
            introduced me to IT support, troubleshooting, networking,
            cybersecurity, software development, and technical documentation.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            <Button
              to="/#projects"
              variant="primary"
            >
              View My Projects
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
            <Button
              href={`${import.meta.env.BASE_URL}documents/Jaycee-Guarino-CV.pdf`}
              download="Jaycee-Guarino-CV.pdf"
              variant="secondary"
            >
              Download CV
              <Download aria-hidden="true" size={16} />
            </Button>
            <Button to="/#contact" variant="secondary">
              Get in Touch
              <ArrowDown aria-hidden="true" size={16} />
            </Button>
          </div>
          <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-sm leading-5 text-muted sm:mt-6 sm:px-4">
            <BriefcaseBusiness
              aria-hidden="true"
              className="shrink-0 text-accent"
              size={17}
            />
            <span>Open to Internship Opportunities</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection
