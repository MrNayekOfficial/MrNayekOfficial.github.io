import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { skills, certifications } from '../data/cosmos'
import { Icon, Reveal, SectionHeading } from './ui'
import TechRadar from './TechRadar'

const lanes = [
  {
    icon: 'spark',
    code: 'LANE_01',
    title: 'Front-end craft',
    text: 'Interfaces that feel intentional: motion, typography, responsive systems and details that survive a second look.',
  },
  {
    icon: 'cpu',
    code: 'LANE_02',
    title: 'Systems & automation',
    text: 'Shell tooling, Linux environments and repeatable workflows — the boring infrastructure that makes ideas reliable.',
  },
  {
    icon: 'globe',
    code: 'LANE_03',
    title: 'Security mindset',
    text: 'Curiosity about how things break, paired with the discipline to build things that hold up.',
  },
  {
    icon: 'send',
    code: 'LANE_04',
    title: 'AI-assisted thinking',
    text: 'Using intelligent tools to explore faster, question assumptions and turn rough concepts into working prototypes.',
  },
]

function SkillRing({ skill }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const [level, setLevel] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    if (reduce) { setLevel(skill.level); return undefined }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1100)
      setLevel(Math.round(skill.level * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, skill.level, reduce])

  const color = skill.group === 'CORE' ? '#22d3ee' : skill.group === 'SYSTEMS' ? '#a78bfa' : '#f472b6'

  return (
    <motion.article
      ref={ref}
      className="skill-card panel"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <span className="corner tl" /><span className="corner br" />
      <div className="skill-ring" style={{ '--level': level, '--ring-color': color }}>
        <span>{level}%</span>
      </div>
      <h3>{skill.name}</h3>
      <small>{skill.group}</small>
    </motion.article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        index="04"
        eyebrow="CAPABILITY MATRIX"
        title="EVERYTHING YOU NEED"
        accent="TO BUILD"
        note="One toolkit for the whole journey — from the typography you feel to the shell scripts you rarely see."
      />

      <Reveal delay={0.05}>
        <TechRadar />
      </Reveal>

      <div className="lanes-grid">
        {lanes.map((lane, i) => (
          <Reveal key={lane.code} delay={i * 0.08} x={i % 2 ? 36 : -36} y={0}>
            <div className="lane-card panel">
              <span className="corner tl" />
              <span className="lane-icon"><Icon name={lane.icon} size={20} /></span>
              <span className="lane-code">{lane.code}</span>
              <h3>{lane.title}</h3>
              <p>{lane.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="matrix-label">
          <span>// SKILL TELEMETRY</span>
          <span>12 MODULES · 3 LANES</span>
        </div>
        <div className="skill-grid">
          {skills.map((skill) => <SkillRing key={skill.name} skill={skill} />)}
        </div>
      </Reveal>

      <Reveal delay={0.14}>
        <div className="cert-row">
          {certifications.map((c) => (
            <span key={c.title}><b>{c.year}</b> · {c.title} <span className="dim">/ {c.issuer}</span></span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
