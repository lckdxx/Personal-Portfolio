function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-24 border-b border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14 lg:px-12 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            03 / Capabilities
          </p>
          <h2
            id="skills-title"
            className="mt-3 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
          >
            Technical skills
          </h2>
        </div>
        <div className="min-h-20 border-t border-border pt-5 lg:border-t-0 lg:pt-0">
          <p className="text-sm leading-6 text-muted">
            Skills content will be added in a later stage.
          </p>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
