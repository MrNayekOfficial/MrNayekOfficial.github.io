export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="mb-3 inline-block rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1 text-xs font-semibold tracking-widest text-accent-500 uppercase">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-ink-600 dark:text-ink-300">
          {subtitle}
        </p>
      )}
    </div>
  )
}
