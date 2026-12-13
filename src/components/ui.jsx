import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const paths = {
  arrow: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
  arrowDown: <><path d="M12 4v15" /><path d="m6 13 6 6 6-6" /></>,
  github: <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2S18.2 2.6 16 4a11 11 0 0 0-5 0C8.8 2.6 7.4 2.9 7.4 2.9a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 6 9.3c0 4.6 2.7 5.7 5.5 6-.5.6-.5 1.1-.5 2V21" />,
  linkedin: <><path d="M6 9v10" /><path d="M6 5.5v.01" /><path d="M11 19v-5a3 3 0 0 1 6 0v5" /><path d="M11 9v10" /><rect x="3" y="3" width="18" height="18" rx="2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  check: <path d="m4 12 5 5L20 6" />,
  cpu: <><rect x="7" y="7" width="10" height="10" rx="1" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></>,
  send: <><path d="m21 3-9 18-2.5-7.5L2 11l19-8Z" /><path d="m9.5 13.5 5-5" /></>,
  download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
  spark: <><path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  external: <><path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
  x: <><path d="M4 4h3.5L20 20h-3.5L4 4Z" /><path d="M20 4 4 20" /></>,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" /><path d="m10.5 9.5 5 2.5-5 2.5z" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" /></>,
  volume: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="M16 9a4 4 0 0 1 0 6" /><path d="M19 6a8 8 0 0 1 0 12" /></>,
  volumeOff: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="m17 9 5 6" /><path d="m22 9-5 6" /></>,
}

export function Icon({ name, size = 16, className = '', strokeWidth = 1.6 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] || paths.spark}
    </svg>
  )
}

export function SectionHeading({ index, eyebrow, title, accent, note }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="section-head"
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <span className="eyebrow">{index} / {eyebrow}</span>
        <h2 className="section-title">
          {title} <em>{accent}</em>
        </h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </motion.div>
  )
}

export function Reveal({ children, delay = 0, y = 28, x = 0, scale = 1, blur = 0, rotate = 0, className = '', as = 'div', amount = 0.15 }) {
  const reduce = useReducedMotion()
  const [narrow, setNarrow] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)')
    const sync = () => setNarrow(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  // Horizontal travel is what pushes panels past a phone's viewport.
  const offsetX = narrow ? 0 : x
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y, x: offsetX, scale, rotate, filter: blur ? `blur(${blur}px)` : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

export function Corners() {
  return (
    <>
      <span className="corner tl" /><span className="corner tr" />
      <span className="corner bl" /><span className="corner br" />
    </>
  )
}

export function Magnetic({ children, strength = 0.22 }) {
  const reduce = useReducedMotion()
  if (reduce) return children
  return (
    <motion.span
      className="magnetic-wrap"
      style={{ display: 'inline-flex' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) * strength
        const y = (e.clientY - rect.top - rect.height / 2) * strength
        e.currentTarget.style.transform = `translate(${x}px, ${y}px)`
      }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translate(0px, 0px)' }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
    >
      {children}
    </motion.span>
  )
}
