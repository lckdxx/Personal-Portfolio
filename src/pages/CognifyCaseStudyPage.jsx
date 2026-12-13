import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarDays,
  ChartNoAxesCombined,
  CodeXml,
  Database,
  FileCode2,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
  Users,
  Wind,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`
const imagePath = (file) => asset(`images/cognify/sanitized/${file}`)

const screens = [
  { src: 'student-dashboard-safe.png', title: 'Student dashboard', alt: 'Cognify student dashboard with personal account details redacted', detail: 'Student dashboard with appointment and advising shortcuts.' },
  { src: 'student-booking-appointment-safe.png', title: 'Appointment booking', alt: 'Cognify appointment booking form with account details redacted', detail: 'The student flow for requesting an advising appointment.' },
  { src: 'student-appointment-page-safe.png', title: 'Student appointments', alt: 'Cognify student appointment list with account details redacted', detail: 'Appointment status and follow-up from the student view.' },
  { src: 'student-notes-safe.png', title: 'Student Notes', alt: 'Cognify consultation notes archive with personal names redacted', detail: 'Consultation note archive with saved notes and note management.' },
  { src: 'student-notes-details-safe.png', title: 'Student Notes details', alt: 'Cognify consultation note details with personal names redacted', detail: 'A consultation note detail view showing appointment context and written notes.' },
  { src: 'adviser-dashboard-safe.png', title: 'Adviser dashboard', alt: 'Cognify adviser dashboard with account details redacted', detail: 'An adviser view for monitoring appointment activity.' },
  { src: 'adviser-appointment-page-safe.png', title: 'Adviser appointments', alt: 'Cognify adviser appointment management screen with personal details redacted', detail: 'Appointment requests and status management for advisers.' },
  { src: 'adviser-availability-safe.png', title: 'Adviser availability', alt: 'Cognify adviser availability schedule with account details redacted', detail: 'Availability controls used to support student scheduling.' },
  { src: 'ai-assistant-page-safe.png', title: 'AI assistant', alt: 'Cognify AI academic inquiry assistant with account details redacted', detail: 'An academic inquiry conversation in the Gemini powered assistant.' },
  { src: 'admin-dashboard-safe.png', title: 'Administrator dashboard', alt: 'Cognify administrator dashboard with account details redacted', detail: 'An administrative overview of platform activity.' },
  { src: 'admin-users-page-safe.png', title: 'User management', alt: 'Cognify administrator user management screen with usernames and contact details redacted', detail: 'Administrator user records and role management.' },
  { src: 'admin-adviser-page-safe.png', title: 'Adviser management', alt: 'Cognify administrator adviser management screen with names and contact details redacted', detail: 'Administrator tools for adviser management.' },
  { src: 'admin-reports-safe.png', title: 'Appointment analytics', alt: 'Cognify appointment analytics and reporting screen with account details redacted', detail: 'Appointment analytics with reporting and export controls.' },
  { src: 'admin-weekly-report-safe.png', title: 'Weekly report', alt: 'Cognify weekly appointment report with account details redacted', detail: 'A weekly view of appointment metrics and activity.' },
  { src: 'admin-monthly-report-safe.png', title: 'Monthly report', alt: 'Cognify monthly appointment report with account details redacted', detail: 'A monthly view of appointment metrics and activity.' },
]

const technologies = [
  { name: 'Django', icon: CodeXml },
  { name: 'PostgreSQL', icon: Database },
  { name: 'HTML', icon: FileCode2 },
  { name: 'JavaScript', icon: CodeXml },
  { name: 'Tailwind CSS', icon: Wind },
  { name: 'Google Gemini API', icon: Bot },
]

const features = [
  { title: 'Role-based dashboards', detail: 'Separate student, adviser, and administrator workspaces with role-based authentication and user management.', icon: Users },
  { title: 'Appointment scheduling', detail: 'Students book appointments; advisers manage availability and approve or reject requests with status tracking.', icon: CalendarDays },
  { title: 'Student Notes', detail: 'Advisers record and manage consultation notes associated with appointments.', icon: FileCode2 },
  { title: 'Academic inquiry assistant', detail: 'A Google Gemini powered assistant supports academic inquiries.', icon: MessageCircle },
  { title: 'Administration', detail: 'Administrator tools support user and adviser management.', icon: ShieldCheck },
  { title: 'Analytics and reports', detail: 'Appointment analytics, weekly and monthly reports, and CSV export.', icon: ChartNoAxesCombined },
]

const contributions = [
  { title: 'Frontend and UI/UX', items: ['Interface development', 'Dashboard and page layouts', 'Responsive user experience'] },
  { title: 'Backend and database', items: ['Django backend development', 'PostgreSQL database design and integration', 'Authentication and user management', 'Appointment booking and scheduling logic'] },
  { title: 'AI and system features', items: ['Google Gemini AI assistant integration', 'Admin dashboard and reporting', 'Student consultation notes'] },
  { title: 'Testing and quality', items: ['Testing and debugging', 'Feature validation and refinement'] },
]

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-heading text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">{title}</h2>
      {description && <p className="mt-4 text-sm leading-6 text-muted sm:text-base">{description}</p>}
    </div>
  )
}

function CognifyCaseStudyPage() {
  const [activeScreen, setActiveScreen] = useState(null)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!activeScreen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') setActiveScreen(null)
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus()
    }
  }, [activeScreen])

  function openScreen(screen, trigger) {
    triggerRef.current = trigger
    setActiveScreen(screen)
  }

  return (
    <main>
      <article>
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:px-12 lg:pb-20">
            <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover">
              <ArrowLeft aria-hidden="true" size={17} />Back to selected projects
            </Link>
            <div className="mt-9 grid items-center gap-10 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Academic project · March–April 2026</p>
                <h1 className="mt-4 font-heading text-5xl font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">Cognify</h1>
                <p className="mt-4 max-w-xl font-heading text-xl font-medium leading-snug tracking-[-0.025em] text-foreground sm:text-2xl">AI-Assisted Academic Advising Platform</p>
                <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">A platform for student, adviser, and administrator workflows, including appointment scheduling, academic inquiry support, consultation notes, and reporting.</p>
                <dl className="mt-7 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <div><dt className="text-xs uppercase tracking-wide text-muted">Role</dt><dd className="mt-1 font-semibold">Full Stack Developer</dd></div>
                  <div><dt className="text-xs uppercase tracking-wide text-muted">Timeline</dt><dd className="mt-1 font-semibold">March–April 2026</dd></div>
                </dl>
              </div>
              <figure className="overflow-hidden rounded-card border border-border bg-surface shadow-sm">
                <button type="button" aria-label="View larger image: Student dashboard" onClick={(event) => openScreen(screens[0], event.currentTarget)} className="group/image block w-full cursor-zoom-in overflow-hidden text-left">
                  <img src={imagePath(screens[0].src)} alt={screens[0].alt} className="block h-auto w-full transition-transform duration-300 group-hover/image:scale-[1.015]" />
                </button>
                <figcaption className="border-t border-border px-4 py-3 text-xs text-muted sm:px-5">Student dashboard · personal details redacted</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section aria-labelledby="overview-title" className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading id="overview-title" eyebrow="01 / Project overview" title="Coordinating academic advising in one platform." />
            <div className="space-y-5 text-sm leading-7 text-muted sm:text-base">
              <p>Cognify is an academic advising platform built around distinct student, adviser, and administrator needs. Its workflows cover scheduling and appointment decisions, AI assisted academic inquiries, consultation notes, and appointment reporting.</p>
              <p>The interface and supporting Django and PostgreSQL services bring these connected tasks into a shared web application.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="goals-title" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading id="goals-title" eyebrow="02 / Project focus" title="Support the advising journey from request to follow-up." description="The work focused on making core advising tasks available through clear role-specific workflows." />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="rounded-card border border-border bg-surface p-5 sm:p-7"><span className="inline-flex size-10 items-center justify-center rounded-full bg-surface-subtle text-muted"><CalendarDays aria-hidden="true" size={19} /></span><h3 className="mt-4 font-heading text-lg font-semibold">Scheduling and decisions</h3><p className="mt-3 text-sm leading-6 text-muted">Connect student booking with adviser availability, appointment review, and status tracking.</p></article>
              <article className="rounded-card border border-border bg-accent-subtle p-5 sm:p-7"><span className="inline-flex size-10 items-center justify-center rounded-full bg-surface text-accent"><GraduationCap aria-hidden="true" size={19} /></span><h3 className="mt-4 font-heading text-lg font-semibold">Guidance and oversight</h3><p className="mt-3 text-sm leading-6 text-muted">Support academic inquiries and consultation follow-up while giving administrators user management and reporting tools.</p></article>
            </div>
          </div>
        </section>

        <section aria-labelledby="features-title" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading id="features-title" eyebrow="03 / Key features" title="Role-specific tools across the advising workflow." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map(({ title, detail, icon: Icon }) => (
              <article key={title} className="rounded-card border border-border bg-surface p-5 sm:p-6"><span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-subtle text-accent"><Icon aria-hidden="true" size={19} /></span><h3 className="mt-4 font-heading text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></article>
            ))}</div>
          </div>
        </section>

        <section aria-labelledby="workflow-title" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading id="workflow-title" eyebrow="04 / Scheduling workflow" title="Availability through consultation follow-up." description="The appointment flow ties adviser scheduling to student requests and post-session records." />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
              ['01', 'Set availability', 'Advisers manage the times students can request.'],
              ['02', 'Book a session', 'Students select a time and submit an appointment request.'],
              ['03', 'Review status', 'Advisers approve or reject requests; students can track appointment status.'],
              ['04', 'Record notes', 'Consultation notes support appointment follow-up.'],
            ].map(([number, title, detail]) => <li key={number} className="rounded-card border border-border bg-surface p-5 sm:p-6"><span className="text-xs font-semibold tracking-[0.16em] text-accent">{number}</span><h3 className="mt-5 font-heading text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></li>)}</ol>
          </div>
        </section>

        <section aria-labelledby="technology-title" className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading id="technology-title" eyebrow="05 / Technology" title="A full-stack web application." description="The application combines a Django backend and PostgreSQL database with a web interface built using HTML, JavaScript, and Tailwind CSS." />
            <div><ul className="grid gap-3 sm:grid-cols-2">{technologies.map(({ name, icon: Icon }) => <li key={name} className="flex items-center gap-3 rounded-card border border-border bg-surface p-4"><span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-accent"><Icon aria-hidden="true" size={17} /></span><span className="text-sm font-semibold">{name}</span></li>)}</ul></div>
          </div>
        </section>

        <section aria-labelledby="role-title" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading id="role-title" eyebrow="06 / My contributions" title="Full Stack Developer" description="My responsibilities covered frontend, backend, data, and quality work across the project." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">{contributions.map(({ title, items }) => (
              <article key={title} className="rounded-card border border-border bg-surface p-5 sm:p-6"><h3 className="font-heading text-base font-semibold">{title}</h3><ul className="mt-4 space-y-2 text-sm leading-6 text-muted">{items.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" /><span>{item}</span></li>)}</ul></article>
            ))}</div>
            <p className="mt-5 text-xs leading-5 text-muted">Project work was collaborative; these are my confirmed areas of contribution.</p>
          </div>
        </section>

        <section aria-labelledby="showcase-title" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading id="showcase-title" eyebrow="07 / Interface showcase" title="Screens from student, adviser, and admin workflows." description="Original Cognify screenshots with personal details and browser addresses redacted. Select an image to view it at full size." />
            <div className="mt-8 grid gap-5 md:grid-cols-2">{screens.map((screen) => (
              <figure key={screen.src} className="overflow-hidden rounded-card border border-border bg-surface">
                <button type="button" aria-label={`View larger image: ${screen.title}`} onClick={(event) => openScreen(screen, event.currentTarget)} className="group/image block w-full cursor-zoom-in overflow-hidden bg-surface-subtle text-left">
                  <img src={imagePath(screen.src)} alt={screen.alt} loading="lazy" className="block h-auto w-full transition-transform duration-300 group-hover/image:scale-[1.01]" />
                </button>
                <figcaption className="border-t border-border px-4 py-4 sm:px-5"><h3 className="font-heading text-base font-semibold">{screen.title}</h3><p className="mt-1 text-sm leading-6 text-muted">{screen.detail}</p></figcaption>
              </figure>
            ))}</div>
          </div>
        </section>

        <section aria-labelledby="learnings-title" className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <SectionHeading id="learnings-title" eyebrow="08 / Project learnings" title="Connecting distinct workflows across one platform." />
            <div className="mt-8 grid gap-4 md:grid-cols-3">{[
              ['Role-specific access', 'Building separate experiences around student, adviser, and administrator responsibilities.'],
              ['Scheduling and follow-up', 'Accounting for adviser availability, appointment decisions, status tracking, and consultation notes.'],
              ['AI integration', 'Integrating an academic inquiry assistant alongside the platform’s core advising workflows.'],
            ].map(([title, detail]) => <article key={title} className="rounded-card border border-border bg-surface p-5 sm:p-6"><h3 className="font-heading text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></article>)}</div>
          </div>
        </section>

        <section aria-labelledby="outcome-title" className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20">
            <SectionHeading id="outcome-title" eyebrow="09 / Project summary" title="A connected academic advising experience." />
            <p className="text-sm leading-7 text-muted sm:text-base">Cognify brings appointment coordination, academic inquiry support, consultation notes, and administration into one full-stack academic project. My work across interface development, Django, PostgreSQL, AI integration, and testing gave me experience connecting these parts into a coherent application.</p>
          </div>
        </section>

        {activeScreen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveScreen(null) }}>
          <section role="dialog" aria-modal="true" aria-label={`${activeScreen.title} screenshot`} className="relative flex max-h-full max-w-full flex-col items-center">
            <button ref={closeRef} type="button" onClick={() => setActiveScreen(null)} aria-label="Close image viewer" className="mb-3 inline-flex min-h-11 items-center gap-2 self-end rounded-full border border-white/30 bg-black/50 px-4 text-sm font-medium text-white transition-colors hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><X aria-hidden="true" size={18} />Close</button>
            <img src={imagePath(activeScreen.src)} alt={activeScreen.alt} className="max-h-[calc(100dvh-6rem)] max-w-full rounded-card object-contain" />
          </section>
        </div>}

        <nav aria-label="Project navigation" className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-12 lg:px-12">
          <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"><ArrowLeft aria-hidden="true" size={17} />Back to all projects</Link>
          <Link to="/projects/hazora" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent">Explore HAZORA<ArrowRight aria-hidden="true" size={17} /></Link>
        </nav>
      </article>
    </main>
  )
}

export default CognifyCaseStudyPage
