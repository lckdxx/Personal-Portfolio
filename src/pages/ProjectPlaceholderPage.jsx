import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function ProjectPlaceholderPage({ title, notFound = false }) {
  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <Link
        to="/#projects"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
      >
        <ArrowLeft aria-hidden="true" size={17} />
        Back to selected projects
      </Link>
      <div className="mt-12 max-w-3xl border-t border-border pt-8 sm:mt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {notFound ? 'Not found' : 'Project details'}
        </p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 text-base leading-7 text-muted">
          {notFound
            ? 'The requested page could not be found.'
            : 'Project content will be added in a later stage.'}
        </p>
      </div>
    </main>
  )
}

export default ProjectPlaceholderPage
