import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/cosmos'
import { Icon, Magnetic } from './ui'
import { scrollToId } from '../lib/scroll'
import { asset } from '../lib/assets'

const Scene = lazy(() => import('./Scene'))

const roles = ['Full-stack developer', 'CS student', 'Systems tinkerer', 'Interface builder']

function useTypewriter(words, reduce) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) {
      setText(words[0])
      return undefined
    }
    const word = words[index % words.length]
    const done = !deleting && text === word
    const empty = deleting && text === ''
    let delay = deleting ? 42 : 78
    if (done) delay = 1500
    if (empty) delay = 260
    const timer = setTimeout(() => {
      if (done) setDeleting(true)
      else if (empty) { setDeleting(false); setIndex((i) => i + 1) }
      else setText(word.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => clearTimeout(timer)
  }, [text, deleting, index, words, reduce])

  return text
}

export default function Hero() {
  const reduce = useReducedMotion()
  const typed = useTypewriter(roles, reduce)
  const [showScene, setShowScene] = useState(false)

  useEffect(() => {
    // Skip the 3D chunk on phones and low-memory devices: it is ~250KB gzip
    // and the CSS fallback already carries the visual identity.
    const small = window.matchMedia('(max-width: 700px)').matches
    const lowMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory < 4
    if (small || lowMemory) return
    try {
      const canvas = document.createElement('canvas')
      setShowScene(Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl')))
    } catch {
      setShowScene(false)
    }
  }, [])

  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="home" className="hero">
      <div className={`hero-canvas${showScene && !reduce ? ' interactive' : ''}`} aria-hidden="true">
        {showScene && !reduce ? (
          <Suspense fallback={<div className="hero-fallback"><span className="ring" /><span className="ring" /><span className="glow" /></div>}>
            <Scene reduce={reduce} />
          </Suspense>
        ) : (
          <div className="hero-fallback"><span className="ring" /><span className="ring" /><span className="glow" /></div>
        )}
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <motion.div {...fade(0.1)}>
            <span className="hero-kicker"><span className="line" /> OPEN TO INTERNSHIPS // WEST BENGAL, INDIA</span>
          </motion.div>

          <h1 className="hero-title">
            <motion.span className="line" initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
              <span>BISWAJIT</span>
            </motion.span>{' '}
            <motion.span className="line" initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}>
              <span className="accent">NAYEK</span>
            </motion.span>
          </h1>

          <motion.div {...fade(0.4)}>
            <div className="hero-role">
              <span style={{ color: 'var(--muted-dim)' }}>&gt; ROLE:</span>
              <span>{typed}</span>
              <span className="caret" />
            </div>
            <p className="hero-sub">
              I build fast, accessible websites and the systems behind them. Currently a CS student shipping
              real sites for schools and small businesses — with <strong style={{ color: 'var(--text)' }}>React,
              vanilla JavaScript</strong> and a soft spot for motion that means something.
            </p>
          </motion.div>

          <motion.div className="hero-actions" {...fade(0.52)}>
            <Magnetic>
              <button className="btn btn-primary" onClick={() => scrollToId('projects')}>
                VIEW PROJECTS <Icon name="arrowDown" size={14} />
              </button>
            </Magnetic>
            <Magnetic>
              <a className="btn" href={asset(profile.resume)} target="_blank" rel="noreferrer">
                <Icon name="download" size={15} /> RÉSUMÉ
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                <Icon name="github" size={15} /> GITHUB
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="hero-socials" {...fade(0.62)}>
            {profile.socials.map((s) => (
              <a key={s.label} className="btn btn-icon" href={s.href} target={s.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" aria-label={s.label}>
                <Icon name={s.name} size={17} />
              </a>
            ))}
          </motion.div>

          <motion.div className="hero-meta" {...fade(0.7)}>
            <div><b>16</b><span>Public Repos</span></div>
            <div><b>04</b><span>Selected Builds</span></div>
            <div><b>03</b><span>Live Sites</span></div>
            <div><b>02</b><span>Core Languages</span></div>
          </motion.div>
        </div>

        <motion.div className="hero-right" initial={reduce ? false : { opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.5 }}>
          <div className="hud-card panel">
            <CornersSimple />
            <div className="hud-head"><span>CORE TELEMETRY</span><i /></div>
            <div className="hud-row"><span>IDENTITY</span><b>BN // 001</b></div>
            <div className="hud-row"><span>STATUS</span><b>ONLINE</b></div>
            <div className="hud-row"><span>FOCUS</span><b>FULL-STACK</b></div>
            <div className="hud-row"><span>BASE</span><b>IN / WB</b></div>
            <div className="hud-row"><span>ACCOUNTS</span><b>03 ACTIVE</b></div>
            <div className="hud-hint"><Icon name="spark" size={12} /> DRAG THE CORE · CLICK TO PULSE</div>
            <div style={{ display: 'flex', gap: 4, marginTop: 16, height: 22, alignItems: 'flex-end' }}>
              {[36, 62, 44, 80, 52, 94, 68, 42, 76, 58, 88, 50, 70, 96, 60, 82].map((h, i) => (
                <span key={i} style={{ flex: 1, height: `${h}%`, background: i % 3 === 0 ? 'var(--violet)' : 'rgba(84, 214, 224, 0.65)', opacity: 0.35 + h / 160 }} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <button className="hero-scroll" onClick={() => scrollToId('about')} aria-label="SCROLL TO DECODE — next section" style={{ background: 'none', border: 0 }}>
        <span>SCROLL TO DECODE</span>
        <span className="track" />
      </button>
    </section>
  )
}

function CornersSimple() {
  return (
    <>
      <span className="corner tl" /><span className="corner tr" />
      <span className="corner bl" /><span className="corner br" />
    </>
  )
}
