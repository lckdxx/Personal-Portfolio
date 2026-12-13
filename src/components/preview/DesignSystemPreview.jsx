import { ArrowRight, Check, Circle } from 'lucide-react'
import Button from '../ui/Button.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'

const colorSwatches = [
  { name: 'Page', token: 'page', className: 'bg-page', usage: 'Canvas' },
  { name: 'Surface', token: 'surface', className: 'bg-surface', usage: 'Cards' },
  {
    name: 'Subtle',
    token: 'surface-subtle',
    className: 'bg-surface-subtle',
    usage: 'Quiet areas',
  },
  { name: 'Accent', token: 'accent', className: 'bg-accent', usage: 'Actions' },
  {
    name: 'Accent subtle',
    token: 'accent-subtle',
    className: 'bg-accent-subtle',
    usage: 'Highlights',
  },
]

function DesignSystemPreview() {
  return (
    <main className="min-h-screen bg-page text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <header className="flex items-center justify-between border-b border-border pb-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-accent"
            />
            <span className="text-sm font-medium tracking-wide">
              Design system
            </span>
          </div>
          <ThemeToggle />
        </header>

        <section
          aria-labelledby="preview-title"
          className="grid gap-8 border-b border-border py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16 lg:py-24"
        >
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Phase 2 · Visual foundations
            </p>
            <h1
              id="preview-title"
              className="font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-7xl"
            >
              A considered
              <br className="hidden sm:block" /> design language.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              A minimal editorial system built around clear typography,
              generous space, and a quiet mauve accent.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-muted lg:self-end">
            <Circle aria-hidden="true" size={8} fill="currentColor" />
            Temporary preview
          </div>
        </section>

        <section
          aria-labelledby="color-title"
          className="grid gap-6 border-b border-border py-10 sm:py-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              01 / Color
            </p>
            <h2
              id="color-title"
              className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Quiet contrast.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              Semantic color roles adapt together when the theme changes.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {colorSwatches.map(({ name, token, className, usage }) => (
              <div
                key={token}
                className="overflow-hidden rounded-card border border-border bg-surface"
              >
                <div
                  aria-label={`${name} color`}
                  className={`h-20 border-b border-border ${className}`}
                  role="img"
                />
                <div className="p-3">
                  <p className="text-sm font-medium">{name}</p>
                  <p className="mt-1 text-xs text-muted">{usage}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="type-title"
          className="grid gap-8 border-b border-border py-10 sm:py-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              02 / Type
            </p>
            <h2
              id="type-title"
              className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Thoughtful type.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              Manrope brings character to headings; Inter keeps reading clear.
            </p>
          </div>
          <div className="space-y-7 rounded-card border border-border bg-surface p-5 sm:p-8">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">
                Heading / Manrope
              </p>
              <p className="font-heading text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Clarity has a voice.
              </p>
            </div>
            <div className="border-t border-border pt-6">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">
                Body / Inter
              </p>
              <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">
                Carefully balanced type sizes and line lengths support
                comfortable reading across screens and surfaces.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="surface-title"
          className="grid gap-6 border-b border-border py-10 sm:py-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              03 / Surfaces
            </p>
            <h2
              id="surface-title"
              className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Space, not clutter.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              Subtle borders and layered neutral surfaces define useful
              groupings without decoration.
            </p>
          </div>
          <div className="rounded-card border border-border bg-surface p-4 sm:p-6">
            <div className="rounded-xl border border-border bg-surface-subtle p-5 sm:p-7">
              <p className="text-sm font-medium">Surface hierarchy</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                A restrained container demonstrates the relationship between
                the canvas, surface, and subtle background.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                <span className="inline-flex items-center gap-2 text-sm text-muted">
                  <Check aria-hidden="true" className="text-accent" size={16} />
                  Clear grouping
                </span>
                <span className="inline-flex items-center gap-2 text-sm text-muted">
                  <Circle
                    aria-hidden="true"
                    className="text-accent"
                    size={10}
                    fill="currentColor"
                  />
                  Soft separation
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="controls-title"
          className="grid gap-6 py-10 sm:py-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              04 / Controls
            </p>
            <h2
              id="controls-title"
              className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Useful by design.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              Consistent shapes, deliberate contrast, and a visible keyboard
              focus treatment.
            </p>
          </div>
          <div className="rounded-card border border-border bg-surface p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Button variants
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button>
                Primary action
                <ArrowRight aria-hidden="true" size={16} />
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="subtle">Subtle</Button>
              <Button disabled>Disabled</Button>
            </div>
            <p className="mt-6 border-t border-border pt-5 text-sm leading-6 text-muted">
              Use the theme control in the page header to inspect these tokens
              and controls in both color schemes.
            </p>
          </div>
        </section>

        <p className="border-t border-border pt-5 text-xs text-muted">
          Temporary preview · Reusable visual foundations · Light and dark
          themes
        </p>
      </div>
    </main>
  )
}

export default DesignSystemPreview
