import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const projects = [
  {
    id: 'cognify',
    name: 'Cognify',
    title: 'Cognify — AI-Assisted Academic Advising Platform',
    description:
      'An AI-assisted academic advising platform supporting student, adviser, and administrator workflows. Contributed as a Full Stack Developer.',
    technologies: ['Django', 'PostgreSQL', 'Gemini API'],
    context: 'Academic project · March–April 2026.',
    role: 'Full Stack Developer',
    to: '/projects/cognify',
    repository: 'https://github.com/lckdxx/cognify_project',
    image: asset('images/cognify/sanitized/student-dashboard-safe.png'),
    imageAlt: 'Cognify student dashboard with academic advising tools',
  },
  {
    id: 'hazora-web',
    name: 'HAZORA',
    title: 'HAZORA — Web Dashboard UI/UX',
    description:
      'Designed the HAZORA web dashboard and contributed research, feature planning, and technical documentation for the capstone.',
    technologies: ['Web Dashboard', 'UI/UX Design'],
    context: 'Academic capstone project developed for an ArchEn Inc. target context.',
    role: 'Researcher and Developer',
    to: '/projects/hazora',
    repository: 'https://github.com/lckdxx/HAZORA-Mobile.git',
    image: asset('images/hazora-web/dashboard.png'),
    imageAlt: 'HAZORA web analytics dashboard with incident, PPE, and risk overview panels',
  },
  {
    id: 'hazora-mobile',
    name: 'HAZORA',
    title: 'HAZORA — Mobile App Early Development',
    description:
      'Contributed mobile UI design and early development, supported by research, feature planning, and technical documentation.',
    technologies: ['Android App', 'UI Design'],
    context: 'Academic capstone project developed for an ArchEn Inc. target context.',
    role: 'Researcher and Developer',
    to: '/projects/hazora#mobile-showcase',
    repository: 'https://github.com/lckdxx/HAZORA-Mobile.git',
    image: asset('images/hazora-mobile/home-dashboard.png'),
    imageAlt: 'HAZORA mobile home dashboard with monitoring status and quick actions',
  },
  {
    id: 'far-robotics',
    name: 'F.A.R. — FIRE ASSAILANT ROBOT',
    title: 'F.A.R. — FIRE ASSAILANT ROBOT',
    description:
      'A compact firefighting robot concept for household response. Flame sensors guide it toward a fire and trigger its water pump.',
    technologies: ['Arduino', 'C++', 'Robotics', 'Embedded Systems'],
    context: 'Group project, developed during A.Y. 2020–2021.',
    role: 'Lead Researcher',
    to: '/projects/far-robotics',
    image: asset('images/far-robotics/project/far-robot-main.png'),
    imageAlt: 'F.A.R. robot prototype with its display and internal components visible',
  },
]

function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-32 border-b border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mb-8 grid gap-4 sm:mb-10 sm:grid-cols-[0.7fr_1.3fr] sm:items-end sm:gap-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              03 / Selected work
            </p>
            <h2
              id="projects-title"
              className="mt-3 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
            >
              Selected projects.
            </h2>
          </div>
          <p className="text-sm leading-6 text-muted sm:text-base">
            A selection of academic and collaborative projects that reflect my
            experience in software development, research, design, and emerging
            technologies.
          </p>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-card border border-border bg-surface"
            >
              <div className="h-52 shrink-0 border-b border-border bg-surface-subtle sm:h-60">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-6 text-center font-heading text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
                    Cognify
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  0{index + 1} / Featured project
                </p>
                <h3 className="mt-3 min-h-[3.5rem] font-heading text-xl font-semibold leading-snug tracking-tight text-foreground sm:min-h-[3.75rem] sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-4 min-h-[4.5rem] text-sm leading-6 text-muted line-clamp-3">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="inline-flex min-h-8 items-center rounded-full border border-border bg-page px-3 py-1 text-xs font-medium text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                <div className="mt-auto border-t border-border pt-4">
                  <p className="text-sm leading-6 text-muted">{project.context}</p>
                  {project.role && (
                    <>
                      <p className="mt-3 text-sm font-medium text-foreground">
                        {project.role}
                      </p>
                    </>
                  )}
                </div>
                <div className="mt-6 flex w-full flex-col items-start gap-2">
                  <Link
                    to={project.to}
                    className="group/link inline-flex min-h-11 w-fit max-w-full items-center justify-center gap-2 rounded-xl border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition-[transform,color,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent-hover hover:bg-accent-hover active:translate-y-0 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none motion-reduce:transition-none"
                    aria-label={`View ${project.name} case study`}
                  >
                    Explore Case Study
                    <ArrowUpRight
                      aria-hidden="true"
                      className="transition-transform duration-200 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
                      size={17}
                    />
                  </Link>
                  {project.repository && (
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} GitHub repository in a new tab`}
                      className="group/repo inline-flex min-h-11 w-fit max-w-full items-center justify-center gap-2 rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-foreground transition-[transform,color,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent hover:bg-accent-subtle hover:text-accent active:translate-y-0 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-[17px]">
                        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.63 2.1 3.2 1.5.1-.72.4-1.22.7-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.23-5.1 5.5.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                      </svg>
                      Source Code
                      <ExternalLink aria-hidden="true" size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
