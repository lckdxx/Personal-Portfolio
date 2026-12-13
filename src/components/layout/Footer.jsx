import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

const footerLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '/#contact' },
]

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 sm:px-8 md:grid-cols-[1fr_auto_auto] md:items-start lg:px-12">
        <div>
          <Link
            to="/#home"
            className="font-heading text-base font-semibold tracking-tight text-foreground"
          >
            Jaycee Thea L. Guarino
          </Link>
          <p className="mt-2 text-sm text-muted">
            © {currentYear} Jaycee Thea L. Guarino
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {footerLinks.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/lckdxx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-accent"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/jaycee-guarino-25b10b384/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-accent"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" aria-label="Back to top">
                <ArrowUp aria-hidden="true" size={17} />Back to top
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
