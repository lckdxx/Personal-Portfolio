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
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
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
          </ul>
        </nav>

        <div aria-label="Social profiles to be added" className="flex gap-4">
          <span className="text-sm text-muted">GitHub</span>
          <span className="text-sm text-muted">LinkedIn</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
