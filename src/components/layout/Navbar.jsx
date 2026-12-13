import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from '../ui/ThemeToggle.jsx'

const navigation = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Certificates', hash: '#certificates' },
  { label: 'Contact', hash: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const onHomePage = pathname === '/'
  const [activeHash, setActiveHash] = useState(() =>
    navigation.some((item) => item.hash === window.location.hash)
      ? window.location.hash
      : '#home',
  )

  useEffect(() => {
    if (!onHomePage) return undefined

    const updateActiveSection = () => {
      const activeSection = navigation
        .filter(({ hash: sectionHash }) => document.querySelector(sectionHash))
        .filter(({ hash: sectionHash }) => document.querySelector(sectionHash).getBoundingClientRect().top <= 160)
        .at(-1)
      setActiveHash(activeSection?.hash ?? '#home')
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [onHomePage, pathname, hash])

  function isActive(item) {
    return onHomePage && activeHash === item.hash
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-page/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
        <Link
          to="/#home"
          onClick={() => setMenuOpen(false)}
          className="group relative inline-flex min-h-11 shrink-0 items-center gap-3 text-foreground focus-visible:outline-none"
          aria-label="Jaycee Guarino — Home"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-xs font-semibold tracking-wide text-accent-foreground transition-[width] duration-300 ease-out motion-reduce:transition-none lg:group-hover:w-[180px] lg:group-focus-visible:w-[180px]"
          >
            <span className="shrink-0">JG</span>
            <span className="w-0 overflow-hidden whitespace-nowrap text-left text-sm font-medium opacity-0 transition-[width,opacity] duration-300 ease-out motion-reduce:transition-none lg:group-hover:ml-2 lg:group-hover:w-[120px] lg:group-hover:opacity-100 lg:group-focus-visible:ml-2 lg:group-focus-visible:w-[120px] lg:group-focus-visible:opacity-100">
              Jaycee Guarino
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.hash}>
                <Link
                  to={`/${item.hash}`}
                  onClick={() => setActiveHash(item.hash)}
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
                onClick={() => {
                  setMenuOpen(false)
                  setActiveHash(item.hash)
                }}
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
