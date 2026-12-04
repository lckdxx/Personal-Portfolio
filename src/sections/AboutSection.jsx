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
            I'm a fourth-year BS Information Technology student seeking an IT
            internship, with interests spanning support, operations, and
            software development.
          </p>
          <p>
            I'm building knowledge in IT support and operations, computer
            maintenance, and basic troubleshooting. I'm also interested in
            networking fundamentals and cybersecurity.
          </p>
          <p>
            My interests also include software and web development, technical
            documentation, and UI/UX design—creating useful, clear experiences
            for people.
          </p>
          <p>
            I'm continuing to develop these skills through my studies and
            projects, and hope to contribute and learn in an IT internship.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
