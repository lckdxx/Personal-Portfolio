import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Droplets,
  Flame,
  Lightbulb,
  TriangleAlert,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const photos = [
  {
    src: asset('images/far-robotics/project/far-robot-main.png'),
    alt: 'F.A.R. robot prototype with its display and internal components visible',
    title: 'The F.A.R. prototype',
    description:
      'A close view of the robot prototype, including its front display.',
  },
  {
    src: asset('images/far-robotics/project/far-robot-testing.png'),
    alt: 'F.A.R. robot during a project test with a light held in front of it',
    title: 'During testing',
    description:
      'The prototype shown during an experimental test setup.',
  },
]

const workflow = [
  {
    number: '01',
    title: 'Detect',
    description: 'Flame sensors detect a nearby flame.',
    icon: Flame,
  },
  {
    number: '02',
    title: 'Approach',
    description: 'The robot moves toward the detected fire.',
    icon: ArrowRight,
  },
  {
    number: '03',
    title: 'Respond',
    description: 'A water pump activates to release water.',
    icon: Droplets,
  },
  {
    number: '04',
    title: 'Alert',
    description: 'A buzzer and LED indicators provide alerts.',
    icon: Bell,
  },
]

const contributions = [
  'Robot testing and experimentation',
  'Research and documentation',
  'Technical writing',
  'Project coordination and task delegation',
]

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 font-heading text-2xl font-semibold tracking-[-0.035em] sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-6 text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}

function ProjectPhoto({ photo }) {
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface">
      <a
        href={photo.src}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open full-size photo: ${photo.title}`}
        className="group/image block overflow-hidden bg-surface-subtle focus-visible:outline-offset-[-4px]"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="block h-auto w-full object-contain"
        />
      </a>
      <figcaption className="mt-auto border-t border-border px-4 py-4 sm:px-5">
        <h3 className="font-heading text-base font-semibold">{photo.title}</h3>
        <p className="mt-1 text-sm leading-6 text-muted">{photo.description}</p>
      </figcaption>
    </figure>
  )
}

function FarRoboticsCaseStudyPage() {
  return (
    <main>
      <article>
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:px-12 lg:pb-20">
            <Link
              to="/#projects"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <ArrowLeft aria-hidden="true" size={17} />
              Back to selected projects
            </Link>

            <div className="mt-9 grid items-center gap-10 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Group academic project · A.Y. 2020–2021
                </p>
                <h1 className="mt-4 font-heading text-5xl font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                  F.A.R.
                </h1>
                <p className="mt-4 max-w-xl font-heading text-xl font-medium leading-snug tracking-[-0.025em] text-foreground sm:text-2xl">
                  Fire Assailant Robot
                </p>
                <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                  A compact firefighting robot concept developed to help
                  address unwanted household fire incidents and reduce
                  accident risks. It detects a nearby flame, moves toward it,
                  and activates a water pump in an attempt to extinguish it.
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-surface p-3.5">
                    <dt className="text-xs font-medium text-muted">Project</dt>
                    <dd className="mt-1 text-sm font-semibold">Group academic</dd>
                  </div>
                  <div className="rounded-xl border border-border bg-surface p-3.5">
                    <dt className="text-xs font-medium text-muted">Period</dt>
                    <dd className="mt-1 text-sm font-semibold">2020–2021</dd>
                  </div>
                  <div className="col-span-2 rounded-xl border border-border bg-surface p-3.5">
                    <dt className="text-xs font-medium text-muted">
                      Group implementation technology
                    </dt>
                    <dd className="mt-1 text-sm font-semibold">
                      Arduino IDE · C++
                    </dd>
                  </div>
                </dl>
              </div>

              <figure className="overflow-hidden rounded-card border border-border bg-surface shadow-sm">
                <a
                  href={photos[0].src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open full-size photo of the F.A.R. prototype"
                  className="group/image block overflow-hidden bg-surface-subtle"
                >
                  <img
                    src={photos[0].src}
                    alt={photos[0].alt}
                    className="block h-auto w-full object-contain"
                  />
                </a>
                <figcaption className="flex items-center justify-between gap-4 border-t border-border px-4 py-3 text-xs text-muted sm:px-5">
                  <span>F.A.R. prototype</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-medium text-accent">
                    View image <ArrowUpRight aria-hidden="true" size={14} />
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="objective-title"
          className="border-b border-border"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="objective-title"
              eyebrow="01 / Problem and objective"
              title="Exploring a first response to small fires."
            />
            <div className="space-y-5 text-sm leading-7 text-muted sm:text-base">
              <p>
                F.A.R. was developed as a compact firefighting robot concept
                to help address unwanted household fire incidents and reduce
                accident risks. The group explored a sensor-led sequence that
                detects a nearby flame and attempts to respond with a water
                pump.
              </p>
              <p>
                The project objective was to investigate this sensor-led
                response sequence through prototype testing—not to replace
                people, established fire-response procedures, or certified
                safety equipment.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="workflow-title"
          className="border-b border-border"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="workflow-title"
              eyebrow="02 / Project concept"
              title="A simple detect-and-respond sequence."
              description="The group project explored a four-step flow from sensing a flame to providing an alert."
            />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map(({ number, title, description, icon: Icon }) => (
                <li
                  key={number}
                  className="rounded-card border border-border bg-surface p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-accent">
                      {number}
                    </span>
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-subtle text-accent">
                      <Icon aria-hidden="true" size={19} />
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="technology-title"
          className="border-b border-border"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="technology-title"
              eyebrow="03 / Technology and components"
              title="The documented building blocks."
              description="Arduino IDE and C++ were the group's implementation technology. My role centered on research, testing, writing, and project coordination."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Arduino IDE · C++',
                  detail: 'Group implementation technology',
                  icon: Lightbulb,
                },
                {
                  title: 'Flame sensors',
                  detail: 'Detect a nearby flame',
                  icon: Flame,
                },
                {
                  title: 'Water pump',
                  detail: 'Releases water in response',
                  icon: Droplets,
                },
                {
                  title: 'Buzzer and LEDs',
                  detail: 'Provide alerts',
                  icon: Bell,
                },
              ].map(({ title, detail, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-card border border-border bg-surface p-5"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-subtle text-accent">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="testing-title"
          className="border-b border-border"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="testing-title"
              eyebrow="04 / Testing and findings"
              title="Reported experimental results."
              description="These figures were reported from the project's academic experiments and describe those test conditions only."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="rounded-card border border-border bg-surface p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Reported flame detection range
                </p>
                <p className="mt-4 font-heading text-4xl font-semibold tracking-[-0.05em] text-accent sm:text-5xl">
                  ~1.24 m
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Approximate detection distance reported in project testing.
                </p>
              </article>
              <article className="rounded-card border border-border bg-surface p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Reported average extinguishing time
                </p>
                <p className="mt-4 font-heading text-4xl font-semibold tracking-[-0.05em] text-accent sm:text-5xl">
                  20.10 sec
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Average reported at a test distance of 1.25 meters.
                </p>
              </article>
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Experimental results are not guaranteed real-world performance;
              they should be understood in the context of the project&apos;s
              academic testing.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="gallery-title"
          className="border-b border-border"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="gallery-title"
              eyebrow="05 / Project gallery"
              title="The prototype and a test in progress."
              description="Original project photos. Select an image to view it at full size."
            />
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {photos.map((photo) => (
                <ProjectPhoto key={photo.src} photo={photo} />
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="role-title"
          className="border-b border-border"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="role-title"
              eyebrow="06 / My role"
              title="Research leadership and project coordination."
            />
            <div className="rounded-card border border-border bg-surface p-5 sm:p-7">
              <h3 className="font-heading text-lg font-semibold tracking-tight">
                Lead Researcher
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                As a group project, my role focused on leading research and
                supporting the team through testing, documentation, technical
                writing, and coordination.
              </p>
              <ul className="mt-5 space-y-3 border-t border-border pt-5">
                {contributions.map((contribution) => (
                  <li
                    key={contribution}
                    className="flex items-start gap-3 text-sm leading-6 text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {contribution}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-5 text-sm leading-6 text-muted">
                Arduino programming, circuit wiring, hardware assembly, and
                troubleshooting were not my individual responsibilities.
                Arduino IDE and C++ describe the group&apos;s implementation
                technology.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="limitations-title"
          className="border-b border-border"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="limitations-title"
              eyebrow="07 / Limitations and safety"
              title="An academic prototype, not fire-safety equipment."
            />
            <aside className="rounded-card border border-border bg-accent-subtle p-5 sm:p-7">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-surface text-accent">
                <TriangleAlert aria-hidden="true" size={19} />
              </span>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                F.A.R. was an academic project and has not been presented as a
                certified fire-safety product. The reported results do not
                establish dependable performance in household emergencies.
                Do not rely on this prototype in place of a fire extinguisher,
                an alarm, or local emergency guidance.
              </p>
            </aside>
          </div>
        </section>

        <section
          aria-labelledby="resources-title"
          className="border-b border-border"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="resources-title"
              eyebrow="08 / Project resources"
              title="Read more and watch the demonstration."
              description="Original project documentation and demonstration video."
            />
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
              <Button
                href="https://sites.google.com/view/fire-assailant-robot?usp=sharing"
                target="_blank"
                rel="noreferrer"
              >
                <BookOpen aria-hidden="true" size={17} />
                Project documentation
                <ArrowUpRight aria-hidden="true" size={16} />
              </Button>
              <Button
                href="https://drive.google.com/file/d/1bpMSR993fZKfXzsbBqg8ncdz1lwVDesG/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                variant="secondary"
              >
                <ArrowUpRight aria-hidden="true" size={16} />
                Demonstration video
              </Button>
            </div>
          </div>
        </section>

        <nav
          aria-label="Project navigation"
          className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-12 lg:px-12"
        >
          <Link
            to="/#projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <ArrowLeft aria-hidden="true" size={17} />
            Back to all projects
          </Link>
          <Link
            to="/projects/hazora"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            Explore HAZORA
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </nav>
      </article>
    </main>
  )
}

export default FarRoboticsCaseStudyPage
