import { Link } from 'react-router-dom'

const variants = {
  primary:
    'border border-accent bg-accent text-accent-foreground hover:border-accent-hover hover:bg-accent-hover',
  secondary:
    'border border-border bg-surface text-foreground hover:bg-surface-subtle',
  subtle:
    'border border-transparent bg-accent-subtle text-accent hover:bg-surface-subtle',
}

function Button({
  to,
  href,
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const Component = to ? Link : href ? 'a' : 'button'
  const destinationProps = to ? { to } : href ? { href } : { type }

  return (
    <Component
      {...destinationProps}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Button
