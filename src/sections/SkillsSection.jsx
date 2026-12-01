const skillGroups = [
  { category: 'Frontend Development', skills: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { category: 'Backend Development', skills: ['Python', 'Flask', 'Django'] },
  { category: 'Databases & Backend Services', skills: ['PostgreSQL', 'Firebase'] },
  { category: 'Mobile Development', skills: ['Flutter'] },
  { category: 'UI/UX Design', skills: ['Figma'] },
  { category: 'Embedded Systems', skills: ['Arduino', 'C++'] },
]

function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-32 border-b border-border"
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
            Technologies &amp; tools.
          </h2>
        </div>
        <div className="space-y-7 border-t border-border pt-5 lg:border-t-0 lg:pt-0">
        <p className="max-w-2xl text-sm leading-6 text-muted sm:text-base">
          Tools and technologies I've worked with through academic projects,
          development activities, and independent learning.
          </p>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-semibold text-foreground">
                {group.category}
              </h3>
              <ul
                aria-label={group.category}
                className="mt-3 flex flex-wrap gap-2"
              >
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
