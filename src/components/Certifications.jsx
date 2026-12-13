import { certifications } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Icon from './Icon'

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Certificates & achievements"
            subtitle="Courses and credentials that back my skills."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 70}>
              <div className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-lg hover:shadow-accent-500/10">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-500/10 text-accent-500 transition group-hover:bg-gradient-to-br group-hover:from-accent-600 group-hover:to-fuchsia-600 group-hover:text-white">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-ink-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
