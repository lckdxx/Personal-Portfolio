import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from '../ui/ThemeToggle.jsx'

const navigation = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Contact', hash: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const onHomePage = pathname === '/'

  function isActive(item) {
    if (item.hash === '#projects' && pathname.startsWith('/projects/')) {
      return true
    }

    return onHomePage && (hash === item.hash || (!hash && item.hash === '#home'))
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-page/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
        <Link
          to="/#home"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-11 items-center gap-3 text-foreground"
          aria-label="Jaycee Thea L. Guarino — Home"
        >
          <span
            aria-hidden="true"
            className="inline-flex size-9 items-center justify-center rounded-full bg-accent text-xs font-semibold tracking-wide text-accent-foreground"
          >
            JG
          </span>
          <span className="hidden text-sm font-medium sm:inline">
            Jaycee Guarino
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.hash}>
                <Link
                  to={`/${item.hash}`}
                  aria-current={isActive(item) ? 'location' : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-3 text-sm transition-colors hover:bg-surface-subtle hover:text-foreground ${
                    isActive(item) ? 'font-medium text-accent' : 'text-muted'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-subtle md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={19} />
            ) : (
              <Menu aria-hidden="true" size={19} />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="border-t border-border bg-page px-5 py-3 md:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col">
          {navigation.map((item) => (
            <li key={item.hash}>
              <Link
                to={`/${item.hash}`}
                aria-current={isActive(item) ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-12 items-center border-b border-border px-2 text-sm last:border-b-0 ${
                  isActive(item) ? 'font-medium text-accent' : 'text-muted'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
