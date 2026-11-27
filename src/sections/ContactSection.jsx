function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14 lg:px-12 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            04 / Get in touch
          </p>
          <h2
            id="contact-title"
            className="mt-3 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
          >
            Contact
          </h2>
        </div>
        <div className="min-h-20 border-t border-border pt-5 lg:border-t-0 lg:pt-0">
          <p className="text-sm leading-6 text-muted">
            Contact details will be added in a later stage.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
