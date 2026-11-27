const variants = {
  primary:
    'border border-accent bg-accent text-accent-foreground hover:border-accent-hover hover:bg-accent-hover',
  secondary:
    'border border-border bg-surface text-foreground hover:bg-surface-subtle',
  subtle:
    'border border-transparent bg-accent-subtle text-accent hover:bg-surface-subtle',
}

function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
