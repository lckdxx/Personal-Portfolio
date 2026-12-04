function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-32 border-b border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14 lg:px-12 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            02 / Experience
          </p>
          <h2
            id="experience-title"
            className="mt-3 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
          >
            Professional experience.
          </h2>
        </div>
        <article className="space-y-5 border-t border-border pt-5 lg:border-t-0 lg:pt-0">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                IT Help Desk OJT
              </h3>
              <p className="mt-1 text-base text-muted">
                Technological Institute of the Philippines
              </p>
            </div>
            <p className="text-sm font-medium text-accent">
              80 Hours Training · A.Y. 2021–2022
            </p>
          </div>
          <p className="text-sm leading-6 text-muted">TIP, Manila</p>
          <ul className="space-y-3 text-sm leading-6 text-muted sm:text-base">
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-accent" />
              <span>
                Performed basic maintenance, system updates, and software
                installations under IT staff supervision.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-accent" />
              <span>
                Assisted users and IT personnel, strengthening communication
                and troubleshooting skills.
              </span>
            </li>
          </ul>
        </article>
      </div>
    </section>
  )
}

export default ExperienceSection
