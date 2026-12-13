import { education } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Icon from './Icon'

export default function Education() {
  return (
    <section id="education" className="relative py-24">
      <div
        className="absolute top-1/3 right-0 -z-10 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="My academic journey"
            subtitle="The foundation behind everything I build."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-3">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 100}>
              <div className="glass flex h-full flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-500/10">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-600 to-fuchsia-600 text-white shadow-lg shadow-accent-500/30">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <span className="mb-2 font-mono text-xs font-semibold text-accent-500">
                  {item.period}
                </span>
                <h3 className="text-base font-bold leading-snug text-ink-900 dark:text-white">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-500 dark:text-ink-400">
                  {item.school}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                    >
                      <span className="mt-1 text-accent-500">▹</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
