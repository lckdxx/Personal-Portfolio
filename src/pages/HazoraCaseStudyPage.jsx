import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Camera,
  ChartNoAxesCombined,
  CircleAlert,
  HardHat,
  ScanLine,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const webScreens = [
  {
    src: asset('images/hazora-web/dashboard.png'),
    alt: 'HAZORA web analytics dashboard with incident, PPE, and risk overview panels',
    title: 'Analytics dashboard',
    description:
      'A consolidated view of incident activity, PPE observations, and risk summaries.',
  },
  {
    src: asset('images/hazora-web/incident-capture.png'),
    alt: 'HAZORA incident captures page showing safety-event images and review filters',
    title: 'Incident captures',
    description:
      'A review screen for captured events, hazard classifications, and inspector validation.',
  },
  {
    src: asset('images/hazora-web/reports.png'),
    alt: 'HAZORA reports page with incident summaries and report records',
    title: 'Reports',
    description:
      'A reporting view for reviewing incident and safety-monitoring summaries.',
  },
]

const mobileScreens = [
  {
    src: asset('images/hazora-mobile/welcome-screen.png'),
    alt: 'HAZORA mobile app welcome screen with project branding',
    title: 'Welcome',
  },
  {
    src: asset('images/hazora-mobile/login-screen.png'),
    alt: 'HAZORA mobile app sign-in screen',
    title: 'Login',
  },
  {
    src: asset('images/hazora-mobile/home-dashboard.png'),
    alt: 'HAZORA mobile home dashboard with monitoring status and quick actions',
    title: 'Home dashboard',
  },
  {
    src: asset('images/hazora-mobile/incident-list.png'),
    alt: 'HAZORA mobile incident list with detected safety events',
    title: 'Incident list',
  },
  {
    src: asset('images/hazora-mobile/incident-details.png'),
    alt: 'HAZORA mobile incident details with hazard information and review status',
    title: 'Incident details',
  },
  {
    src: asset('images/hazora-mobile/messages.png'),
    alt: 'HAZORA mobile messages inbox',
    title: 'Messages',
  },
  {
    src: asset('images/hazora-mobile/profile.png'),
    alt: 'HAZORA mobile inspector profile screen',
    title: 'Profile',
  },
]

const technologies = [
  { name: 'ESP32-CAM', detail: 'Camera-based IoT device', icon: Camera },
  { name: 'YOLOv8', detail: 'Object detection model', icon: ScanLine },
  {
    name: 'Computer Vision',
    detail: 'PPE and hazard recognition',
    icon: ChartNoAxesCombined,
  },
  {
    name: 'Android · Java',
    detail: 'Mobile app for safety inspectors',
    icon: Smartphone,
  },
]

const features = [
  {
    title: 'PPE detection',
    detail: 'Identifies hard hats, safety shoes, and safety vests.',
    icon: HardHat,
  },
  {
    title: 'Hazard detection',
    detail:
      'Highlights tripping hazards, protruding objects, improper scaffolding, and unsafe material handling.',
    icon: CircleAlert,
  },
  {
    title: 'Web monitoring and analytics',
    detail:
      'Presents monitoring activity, incident captures, and report summaries in a web-based platform.',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'Inspector notifications',
    detail:
      'Supports safety inspectors with an Android app and in-app and email notifications.',
    icon: Bell,
  },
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

function ScreenshotLink({ src, alt, label, children }) {
  return (
    <a
      href={src}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open full-size ${label} screenshot in a new tab`}
      className="group/image block overflow-hidden rounded-xl focus-visible:outline-offset-4"
    >
      {children || (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="block h-auto w-full transition-transform duration-300 group-hover/image:scale-[1.015]"
        />
      )}
    </a>
  )
}

function HazoraCaseStudyPage() {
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
                  Academic capstone · Developed for ArchEn Inc.
                </p>
                <h1 className="mt-4 font-heading text-5xl font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                  HAZORA
                </h1>
                <p className="mt-4 max-w-xl font-heading text-xl font-medium leading-snug tracking-[-0.025em] text-foreground sm:text-2xl">
                  IoT-Based Hazard Detection System with AI Integration
                </p>
                <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                  A construction-site safety monitoring concept combining
                  camera-based IoT and AI-powered computer vision to help
                  identify PPE non-compliance and potential hazards.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {['Construction safety', 'IoT', 'AI computer vision'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="inline-flex min-h-8 items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <figure className="overflow-hidden rounded-card border border-border bg-surface shadow-sm">
                <ScreenshotLink
                  src={webScreens[0].src}
                  alt={webScreens[0].alt}
                  label="analytics dashboard"
                />
                <figcaption className="flex items-center justify-between gap-4 border-t border-border px-4 py-3 text-xs text-muted sm:px-5">
                  <span>Safety monitoring and analytics platform</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-medium text-accent">
                    View image <ArrowUpRight aria-hidden="true" size={14} />
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="overview-title"
          className="border-b border-border"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="overview-title"
              eyebrow="01 / Overview"
              title="Making safety observations easier to follow up."
            />
            <div className="space-y-5 text-sm leading-7 text-muted sm:text-base">
              <p>
                HAZORA explores how camera-based monitoring can support
                construction-site safety. The academic capstone project was
                developed for ArchEn Inc. around a practical challenge:
                identifying safety concerns in a busy work environment and
                bringing those observations to inspectors’ attention.
              </p>
              <p>
                An ESP32-CAM provides the camera input, while a YOLOv8-based
                detection system applies computer vision to recognize selected
                PPE and hazard categories. A web platform and Android app
                present incident information for review and awareness.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="problem-title"
          className="border-b border-border"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="problem-title"
              eyebrow="02 / Problem and solution"
              title="From site observations to safety awareness."
              description="Construction work changes throughout the day, and potential safety issues can be difficult to notice and communicate consistently."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="rounded-card border border-border bg-surface p-5 sm:p-7">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-surface-subtle text-muted">
                  <CircleAlert aria-hidden="true" size={19} />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight">
                  The challenge
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Inspectors need to monitor PPE compliance and stay alert to
                  hazards such as trip risks, exposed or protruding objects,
                  unsafe scaffolding, and material-handling issues.
                </p>
              </article>
              <article className="rounded-card border border-border bg-accent-subtle p-5 sm:p-7">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-surface text-accent">
                  <ShieldCheck aria-hidden="true" size={19} />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight">
                  The approach
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  HAZORA brings camera-based detections, incident records,
                  inspector review, and notifications together to support
                  ongoing safety monitoring and incident awareness. It is an
                  aid for review, not a replacement for on-site judgment.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="features-title"
          className="border-b border-border"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="features-title"
              eyebrow="03 / Key features"
              title="A connected safety-monitoring workflow."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map(({ title, detail, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-card border border-border bg-surface p-5 sm:p-6"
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
          aria-labelledby="web-showcase-title"
          className="border-b border-border"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="web-showcase-title"
              eyebrow="04 / Web platform"
              title="A closer look at the monitoring interface."
              description="The web platform groups analytics, incident captures, and report summaries into screens for reviewing safety activity. Select a screenshot to open it at full size."
            />
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {webScreens.map((screen, index) => (
                <figure
                  key={screen.src}
                  className={`overflow-hidden rounded-card border border-border bg-surface ${
                    index === 0 ? 'lg:col-span-2' : ''
                  }`}
                >
                  <ScreenshotLink
                    src={screen.src}
                    alt={screen.alt}
                    label={screen.title.toLowerCase()}
                  >
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      loading="lazy"
                      className="block h-auto w-full bg-surface-subtle transition-transform duration-300 group-hover/image:scale-[1.01]"
                    />
                  </ScreenshotLink>
                  <figcaption className="border-t border-border px-4 py-4 sm:px-5">
                    <h3 className="font-heading text-base font-semibold">
                      {screen.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      {screen.description}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="mobile-showcase"
          aria-labelledby="mobile-showcase-title"
          className="scroll-mt-24 border-b border-border sm:scroll-mt-28"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="mobile-showcase-title"
              eyebrow="05 / Mobile application"
              title="Safety information for inspectors on the go."
              description="The Android app brings together account access, a monitoring dashboard, incident review, messages, and inspector profile screens. Select any screen to view the original image."
            />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {mobileScreens.map((screen, index) => (
                <figure
                  key={screen.src}
                  className={`overflow-hidden rounded-card border border-border bg-surface ${
                    index === 6 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <ScreenshotLink
                    src={screen.src}
                    alt={screen.alt}
                    label={`${screen.title.toLowerCase()} mobile app`}
                  />
                  <figcaption className="border-t border-border px-3 py-3 text-center text-sm font-medium text-foreground">
                    {screen.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="technology-title"
          className="border-b border-border"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="technology-title"
              eyebrow="06 / Technology"
              title="The building blocks."
              description="Technologies and methods identified in the project materials."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {technologies.map(({ name, detail, icon: Icon }) => (
                <li
                  key={name}
                  className="flex items-start gap-3 rounded-card border border-border bg-surface p-4"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-accent">
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{name}</span>
                    <span className="mt-1 block text-xs leading-5 text-muted">
                      {detail}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="limitations-title"
          className="border-b border-border"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="limitations-title"
              eyebrow="07 / Challenges and limitations"
              title="Tested with care, with more validation ahead."
            />
            <div className="rounded-card border border-border bg-surface p-5 sm:p-7">
              <p className="text-sm leading-7 text-muted sm:text-base">
                The dataset was gathered during site visits, while system
                testing was conducted in controlled environments. Full testing
                in an actual construction site was not conducted, so the system
                should not be treated as validated for live-site use.
              </p>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                Cluttered scenes and changing site conditions can contribute to
                false positives. Manual correction and ongoing dataset updates
                may be needed to improve the quality of detections.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="role-title" className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading
              id="role-title"
              eyebrow="08 / MY ROLE"
              title="Research leadership and interface design."
            />
            <div className="rounded-card border border-border bg-surface p-5 sm:p-7">
              <h3 className="font-heading text-lg font-semibold tracking-tight">
                Researcher and Developer
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                My contributions focused on UI design for the web dashboard
                and mobile application, research, feature planning, technical
                documentation, and technical considerations.
              </p>
              <ul className="mt-5 space-y-4 border-t border-border pt-5">
                <li>
                  <h4 className="text-sm font-semibold text-foreground">
                    Web Platform UI Design
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Designed the user interface of the HAZORA web monitoring
                    platform.
                  </p>
                </li>
                <li>
                  <h4 className="text-sm font-semibold text-foreground">
                    Android Application UI Design
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Designed the mobile application&apos;s user interface and
                    screens.
                  </p>
                </li>
                <li>
                  <h4 className="text-sm font-semibold text-foreground">
                    Research Leadership
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Contributed research and feature planning for the capstone.
                  </p>
                </li>
              </ul>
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
            to="/projects/far-robotics"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            Explore next project
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </nav>
      </article>
    </main>
  )
}

export default HazoraCaseStudyPage
