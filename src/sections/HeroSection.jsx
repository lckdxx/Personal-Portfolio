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
        className="mx-auto flex max-w-6xl flex-col justify-center px-5 py-12 sm:px-8 sm:py-14 lg:min-h-[min(78vh,700px)] lg:px-12 lg:py-16"
      >
        <div className="grid w-full items-center gap-9 md:grid-cols-[minmax(0,1fr)_minmax(220px,0.72fr)] md:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)] lg:gap-16">
          <div className="min-w-0">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent sm:mb-5 sm:text-sm">
            Hybrid IT Professional / IT Intern
          </p>
          <h1
            id="hero-title"
            className="max-w-2xl font-heading text-4xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-[3.5rem]"
          >
            Technology enthusiast.<br />
            Creative problem solver.<br />
            Aspiring IT professional.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:mt-6 sm:text-lg sm:leading-8">
            I'm Jaycee, a fourth-year BS Information Technology student with experience in software development, IT support, and collaborative technical projects. I enjoy building practical solutions, exploring new technologies, and turning ideas into useful experiences.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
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
          <div className="mt-4 inline-flex max-w-full items-center gap-2 text-sm leading-5 text-muted">
            <BriefcaseBusiness
              aria-hidden="true"
              className="shrink-0 text-accent"
              size={15}
            />
            <span>Open to IT internship opportunities</span>
          </div>
          </div>
          <div className="mx-auto w-full max-w-[260px] md:max-w-[250px] lg:max-w-[330px]">
            <div className="aspect-square overflow-hidden rounded-full border border-border bg-surface-subtle">
              <img
                src={`${import.meta.env.BASE_URL}images/jaycee-guarino-portrait.webp`}
                alt="Professional portrait of Jaycee with long dark hair, wearing a white blouse and smiling."
                className="h-full w-full rounded-full object-cover object-[center_38%]"
                width="1254"
                height="1254"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection
