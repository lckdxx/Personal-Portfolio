import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/useTheme.js'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      aria-pressed={isDark}
      onClick={toggleTheme}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-subtle"
    >
      <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
    </button>
  )
}

export default ThemeToggle
