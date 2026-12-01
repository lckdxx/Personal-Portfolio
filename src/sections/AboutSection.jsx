function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-32 border-b border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14 lg:px-12 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            01 / Introduction
          </p>
          <h2
            id="about-title"
            className="mt-3 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
          >
            A little about me.
          </h2>
        </div>
        <div className="space-y-5 border-t border-border pt-5 text-base leading-7 text-muted lg:border-t-0 lg:pt-0">
          <p>
            I'm a fourth-year Information Technology student developing my
            skills across software development, interface design, databases,
            and emerging technologies.
          </p>
          <p>
            Through academic and collaborative projects, I've gained experience
            exploring technical problems, developing system solutions,
            conducting research, and translating ideas into functional
            applications.
          </p>
          <p>
            I'm particularly interested in the intersection of development and
            design—building solutions that are not only functional but also
            intuitive and meaningful to their users.
          </p>
          <p>
            I'm continuously learning, experimenting with new tools, and
            looking for opportunities to grow as an IT professional.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
