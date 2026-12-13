import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { projects, identities } from '../data/cosmos'
import { Icon, SectionHeading } from './ui'
import { asset } from '../lib/assets'

const filters = [
  { id: 'all', label: 'ALL BUILDS' },
  { id: 'core', label: 'CORE' },
  { id: 'systems', label: 'BUILD LANE' },
  { id: 'creative', label: 'EARLY LAB' },
]

const colorFor = (owner) => identities.find((i) => i.id === owner)?.color || '#22d3ee'

function TiltCard({ children }) {
  const reduce = useReducedMotion()
  const onMove = (e) => {
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateZ(10px)`
  }
  const onLeave = (e) => { e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)' }
  return (
    <div onMouseMove={onMove} onMouseLeave={onLeave} style={{ transformStyle: 'preserve-3d', transition: 'transform .25s var(--ease)' }}>
      {children}
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const shown = filter === 'all' ? projects : projects.filter((p) => p.owner === filter)

  return (
    <section id="projects" className="section">
      <SectionHeading
        index="06"
        eyebrow="DEPLOYED SYSTEMS"
        title="SELECTED"
        accent="BUILDS"
        note="Four real projects, each with its source and — where it exists — a live site. Filter by lane, then open the build."
      />

      <div className="project-filters" role="group" aria-label="Filter projects by account">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`project-filter${filter === f.id ? ' active' : ''}`}
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
          >
            {f.label}
          </button>
        ))}
        <span className="project-count" aria-live="polite">{shown.length} SHOWN</span>
      </div>

      <motion.div className="project-grid" layout>
        <AnimatePresence mode="popLayout">
          {shown.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={reduce ? false : { opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.045, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard>
                <article className="project-card panel" style={{ '--card-color': colorFor(project.owner) }}>
                  <span className="corner tl" /><span className="corner br" />

                  {project.image && (
                    <div className="project-media">
                      <img
                        src={asset(project.image)}
                        alt={`Screenshot of ${project.title}`}
                        width="1200"
                        height="750"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}

                  <div className="project-top">
                    <span className="project-index">SYS.{String(i + 1).padStart(2, '0')}</span>
                    <span className="project-badge">{project.account}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <span className="project-category">{project.category}</span>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={project.url} target="_blank" rel="noreferrer">
                      SOURCE <Icon name="github" size={13} />
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        LIVE SITE <Icon name="external" size={12} />
                      </a>
                    )}
                    <span className="mono dim" style={{ marginLeft: 'auto', fontSize: 9 }}>
                      {project.live ? 'DEPLOYED' : 'OPEN SOURCE'}
                    </span>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
