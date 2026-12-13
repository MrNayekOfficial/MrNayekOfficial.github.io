import { experience } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Where I've gained hands-on experience"
            subtitle="Every project and role teaches me something new."
          />
        </Reveal>

        <div className="relative border-l-2 border-ink-200 pl-8 sm:pl-10 dark:border-ink-800">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={i * 100}>
              <div className="relative mb-10 last:mb-0">
                <span className="absolute -left-[2.45rem] top-1 grid h-5 w-5 place-items-center sm:-left-[3.1rem]">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-accent-500/40" />
                  <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-accent-500 to-fuchsia-500" />
                </span>

                <div className="glass rounded-2xl p-6 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent-500/10">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-ink-900 dark:text-white">
                      {item.role}
                    </h3>
                    <span className="rounded-full bg-accent-500/10 px-3 py-1 font-mono text-xs font-semibold text-accent-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="mb-3 text-sm font-semibold text-accent-500">
                    @ {item.company}
                  </p>
                  <ul className="space-y-1.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                      >
                        <span className="mt-1 text-accent-500">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
