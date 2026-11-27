import { ArrowDown, ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import Button from '../components/ui/Button.jsx'
import { Link } from 'react-router-dom'

function HeroSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="scroll-mt-24 border-b border-border"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
        className="mx-auto grid min-h-[min(76vh,760px)] max-w-6xl content-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16 lg:px-12"
      >
        <div className="max-w-3xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
            Personal portfolio
          </p>
          <h1
            id="hero-title"
            className="font-heading text-5xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-7xl lg:text-8xl"
          >
            Hybrid IT
            <br />
            Professional
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            I bring a hybrid perspective to technology, connecting technical
            thinking, thoughtful design, and practical problem-solving.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              to="/#projects"
              variant="primary"
              className="px-5 py-2.5"
            >
              Selected projects
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
            <Link
              to="/#about"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle"
            >
              More about me
              <ArrowDown aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
        <p className="max-w-48 border-l border-accent pl-4 text-sm leading-6 text-muted lg:mb-2">
          Technology, design, and problem-solving.
        </p>
      </motion.div>
    </section>
  )
}

export default HeroSection
