import {
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Mail,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'

function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-32"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14 lg:px-12 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            05 / Get in touch
          </p>
          <h2
            id="contact-title"
            className="mt-3 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
          >
            Let's connect.
          </h2>
        </div>
        <div className="border-t border-border pt-5 lg:border-t-0 lg:pt-0">
          <p className="max-w-2xl text-base leading-7 text-muted">
            I'm open to internship opportunities, collaboration, and
            conversations about technology, development, and design. Feel free
            to reach out!
          </p>
          <Button
            href="mailto:jayceethea@gmail.com"
            variant="primary"
            className="mt-6"
          >
            <Mail aria-hidden="true" size={17} />
            Send Me an Email
          </Button>

          <ul className="mt-7 flex flex-wrap gap-3">
            <li>
              <a
                href="mailto:jayceethea@gmail.com"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Mail aria-hidden="true" className="text-accent" size={17} />
                jayceethea@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://github.com/lckdxx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <CodeXml aria-hidden="true" className="text-accent" size={17} />
                GitHub
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/jaycee-guarino-25b10b384/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <BriefcaseBusiness
                  aria-hidden="true"
                  className="text-accent"
                  size={17}
                />
                LinkedIn
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
