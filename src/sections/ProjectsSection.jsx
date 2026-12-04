import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const projects = [
  {
    id: 'cognify',
    name: 'Cognify',
    title: 'Cognify — AI-Assisted Academic Advising Platform',
    description:
      'An AI-assisted academic advising platform. My role was Full Stack Developer.',
    technologies: ['Django', 'PostgreSQL'],
    context: 'Academic project.',
    role: 'Full Stack Developer',
    to: '/projects/cognify',
    image: null,
  },
  {
    id: 'hazora-web',
    name: 'HAZORA',
    title: 'HAZORA — Web Dashboard UI/UX',
    description:
      'Focused on web dashboard UI design, research, feature planning, technical documentation, and technical considerations for the HAZORA capstone.',
    technologies: ['Web Dashboard', 'UI/UX Design'],
    context: 'Academic capstone project developed for an ArchEn Inc. target context.',
    role: 'Researcher and Developer',
    to: '/projects/hazora',
    image: asset('images/hazora-web/dashboard.png'),
    imageAlt: 'HAZORA web analytics dashboard with incident, PPE, and risk overview panels',
  },
  {
    id: 'hazora-mobile',
    name: 'HAZORA',
    title: 'HAZORA — Mobile App Early Development',
    description:
      'Focused on mobile UI design and early development, alongside research, feature planning, technical documentation, and technical considerations.',
    technologies: ['Android App', 'UI Design'],
    context: 'Academic capstone project developed for an ArchEn Inc. target context.',
    role: 'Researcher and Developer',
    to: '/projects/hazora',
    image: asset('images/hazora-mobile/home-dashboard.png'),
    imageAlt: 'HAZORA mobile home dashboard with monitoring status and quick actions',
  },
  {
    id: 'far-robotics',
    name: 'F.A.R. — FIRE ASSAILANT ROBOT',
    title: 'F.A.R. — FIRE ASSAILANT ROBOT',
    description:
      'A compact firefighting robot concept designed for household fire-response scenarios. Flame sensors detect a nearby fire, prompting the robot to approach and activate a water pump.',
    technologies: ['Arduino', 'C++', 'Robotics', 'Embedded Systems'],
    context: 'Group project, developed during A.Y. 2020–2021.',
    role: 'Lead Researcher',
    contributions: [
      'Robot testing and experimentation',
      'Research and documentation',
      'Technical writing',
      'Project coordination and task delegation',
    ],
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
              <div className="aspect-[16/8] min-h-44 border-b border-border bg-surface-subtle sm:min-h-52">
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
                <h3 className="mt-3 font-heading text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted">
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
                <div className="mt-5 border-t border-border pt-4">
                  <p className="text-sm leading-6 text-muted">{project.context}</p>
                  {project.role && (
                    <>
                      <p className="mt-3 text-sm font-medium text-foreground">
                        {project.role}
                      </p>
                      {project.contributions && (
                        <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                          {project.contributions.map((contribution) => (
                            <li
                              key={contribution}
                              className="flex items-start gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-accent"
                              />
                              <span>{contribution}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </div>
                <Link
                  to={project.to}
                  className="group/link mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full text-sm font-semibold text-accent transition-colors hover:text-accent-hover focus-visible:outline-offset-4"
                  aria-label={`View ${project.name} case study`}
                >
                  View Case Study
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    size={17}
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
