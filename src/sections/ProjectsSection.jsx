import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const projects = [
  { title: 'HAZORA', to: '/projects/hazora' },
  { title: 'F.A.R. Robotics', to: '/projects/far-robotics' },
]

function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-24 border-b border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mb-8 grid gap-4 sm:mb-10 sm:grid-cols-[0.7fr_1.3fr] sm:items-end sm:gap-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              02 / Selected work
            </p>
            <h2
              id="projects-title"
              className="mt-3 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
            >
              Selected projects
            </h2>
          </div>
          <p className="text-sm leading-6 text-muted">
            Project details will be added in a later stage.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.to}>
              <Link
                to={project.to}
                className="group flex min-h-48 flex-col justify-between rounded-card border border-border bg-surface p-5 transition-colors hover:border-accent sm:min-h-56 sm:p-7"
                aria-label={`View ${project.title} project placeholder`}
              >
                <span className="text-xs font-medium tracking-wide text-muted">
                  0{index + 1}
                </span>
                <span className="flex items-end justify-between gap-4">
                  <span className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {project.title}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="shrink-0 text-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    size={21}
                  />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
