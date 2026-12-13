import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { journey, identities } from '../data/cosmos'
import { palette } from '../lib/palette'
import { Reveal, SectionHeading } from './ui'

const colorFor = (node) => identities.find((i) => i.id === node)?.color || palette.cyan

export default function Journey() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 30%'] })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])
  const [narrow, setNarrow] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)')
    const sync = () => setNarrow(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  return (
    <section id="journey" className="section" ref={ref}>
      <SectionHeading
        index="08"
        eyebrow="JOURNEY LOG"
        title="SIGNAL TO"
        accent="SYSTEM"
        note="Three accounts, one continuous path — foundations, shipped builds and early experiments."
      />

      <div className="journey-wrap">
        <Reveal className="journey-sticky" x={-40} y={0}>
          <span className="eyebrow">FIRST COMMIT → NOW</span>
          <h3>Every build leaves a trace.</h3>
          <p>Scroll to trace the sequence: experimentation, shipped work, identity, then one portfolio system.</p>
          <div className="mono dim" style={{ marginTop: 26, fontSize: 10, letterSpacing: '0.14em' }}>
            <span style={{ color: 'var(--cyan)' }}>●</span> TIMELINE ONLINE
          </div>
        </Reveal>

        <div className="journey-track">
          <motion.div className="journey-progress" style={{ scaleY: reduce ? 1 : scaleY, height: 'calc(100% - 24px)' }} />
          {journey.map((item, i) => (
            <motion.div
              key={item.year}
              className="journey-item"
              style={{ '--node-color': colorFor(item.node) }}
              initial={reduce ? false : { opacity: 0, x: narrow ? 0 : i % 2 ? 50 : -30, y: 16 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="journey-year">{item.year}</span>
              <span className="journey-tag">// {item.tag}</span>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
