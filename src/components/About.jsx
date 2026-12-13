import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { profile } from '../data/cosmos'
import { palette } from '../lib/palette'
import { Icon, Reveal, SectionHeading } from './ui'

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce) return undefined
    let frame
    const start = performance.now()
    const duration = 1400
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setShown(Math.round(value * eased))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, reduce])

  return <span ref={ref}>{shown}<i>{suffix}</i></span>
}

const principles = [
  { icon: 'cpu', keys: 'SHIFT + INTENT', text: 'Direction before speed — the human decides what matters.' },
  { icon: 'spark', keys: 'CTRL + CURIOSITY', text: 'AI accelerates research; I still verify every answer.' },
  { icon: 'globe', keys: 'CMD + CRAFT', text: 'Ship small, ship real, then make it remarkable.' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading
        index="03"
        eyebrow="MISSION LOG"
        title="HUMAN INTENT"
        accent="MACHINE PRECISION"
        note="Progress here isn't a straight line — it's a system of experiments, corrections and small wins that compound."
      />

      <div className="about-grid">
        <Reveal className="about-copy" x={-40} y={0}>
          <p>{profile.summary}</p>
          <p>
            The three GitHub accounts are separate on purpose: one for <strong>foundations</strong> and this
            portfolio, one for <strong>client and school builds</strong>, and one for <strong>early C
            experiments</strong>. Same person, different stages of the work — nothing here is a persona.
          </p>
          <p>
            I treat AI as an intelligent collaborator, not an autopilot. It compresses the distance between
            a question and a prototype; judgement, taste and responsibility stay human.
          </p>

          <div className="about-quote">
            “The machine can generate a thousand paths. Intelligence is choosing the one worth walking.”
          </div>

          <div className="stat-grid">
            {profile.stats.map((stat) => (
              <div className="stat-box panel" key={stat.label}>
                <b><Counter value={stat.value} suffix={stat.suffix} /></b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="neural-panel panel" x={40} y={0}>
          <span className="corner tl" /><span className="corner tr" />
          <span className="corner bl" /><span className="corner br" />
          <h3>NEURAL LINK // ACTIVE</h3>
          <p>Two forces, one output. The system only moves when intent and computation agree.</p>

          <div className="neural-diagram">
            <svg viewBox="0 0 400 220" aria-hidden="true">
              <defs>
                <linearGradient id="flowGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={palette.violet} />
                  <stop offset="50%" stopColor={palette.cyan} />
                  <stop offset="100%" stopColor={palette.cyan} />
                </linearGradient>
                <radialGradient id="brainGlow">
                  <stop offset="0%" stopColor={palette.cyan} stopOpacity="0.35" />
                  <stop offset="100%" stopColor={palette.cyan} stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="110" r="78" fill="url(#brainGlow)" />
              <path className="neural-flow" d="M65 110 C 120 40, 170 40, 200 110" fill="none" stroke={palette.violet} strokeWidth="1.2" opacity="0.8" />
              <path className="neural-flow" d="M65 110 C 120 180, 170 180, 200 110" fill="none" stroke={palette.cyan} strokeWidth="1.2" opacity="0.8" />
              <path className="neural-flow" d="M200 110 C 240 55, 285 55, 335 110" fill="none" stroke="url(#flowGradient)" strokeWidth="1.2" />
              <path className="neural-flow" d="M200 110 C 240 165, 285 165, 335 110" fill="none" stroke="url(#flowGradient)" strokeWidth="1.2" />
              <circle cx="65" cy="110" r="16" fill={palette.panel} stroke={palette.violet} strokeWidth="1.2" />
              <text x="65" y="114" textAnchor="middle" fill={palette.violet} fontSize="10" fontFamily="IBM Plex Mono">H</text>
              <circle cx="335" cy="110" r="16" fill={palette.panel} stroke={palette.cyan} strokeWidth="1.2" />
              <text x="335" y="114" textAnchor="middle" fill={palette.cyan} fontSize="10" fontFamily="IBM Plex Mono">AI</text>
              <circle cx="200" cy="110" r="26" fill={palette.deep} stroke={palette.cyan} strokeWidth="1.2" />
              <text x="200" y="114" textAnchor="middle" fill={palette.warm} fontSize="10" fontFamily="IBM Plex Mono">OUT</text>
              <circle cx="200" cy="110" r="36" fill="none" stroke={palette.violet} strokeWidth="0.6" strokeDasharray="2 6" opacity="0.6" />
            </svg>
            <span className="neural-node-label left">HUMAN INTENT</span>
            <span className="neural-node-label right">MACHINE SPEED</span>
            <span className="neural-node-label bottom">REAL SOFTWARE</span>
          </div>

          <div style={{ marginTop: 16, borderTop: '1px solid var(--line)', paddingTop: 18 }}>
            {principles.map((item) => (
              <div key={item.keys} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px dashed rgba(154,180,206,.11)' }}>
                <span style={{ color: 'var(--cyan)', marginTop: 2 }}><Icon name={item.icon} size={15} /></span>
                <span>
                  <b className="mono" style={{ display: 'block', fontSize: 9, letterSpacing: '0.14em', color: 'var(--cyan)' }}>{item.keys}</b>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{item.text}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
