import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export const INTRO_SEEN_KEY = 'neural-intro-seen'

const breachLogs = [
  '> BOOTING NEURAL INTERFACE...',
  '> MOUNTING IDENTITY ORBITS... OK',
  '> HANDSHAKE: GITHUB SIGNAL... OK',
]

const reviveLogs = [
  '> OPERATOR DETECTED: BISWAJIT NAYEK',
  '> ACCESS KEY: HUMAN_INTENT // ACCEPTED',
  '> INJECTING CLEAN RUNTIME...',
]

/**
 * Short cinematic boot screen. Shown once per browser session and capped at
 * ~1.4s. Recruiters should reach the content, not the animation.
 */
export default function Preloader({ onDone, reduce }) {
  const [phase, setPhase] = useState('breach') // breach | revive | online
  const [lines, setLines] = useState([])
  const [progress, setProgress] = useState(12)

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1')
    } catch { /* storage may be unavailable */ }
    onDone()
  }, [onDone])

  useEffect(() => {
    let alreadySeen = false
    try {
      alreadySeen = sessionStorage.getItem(INTRO_SEEN_KEY) === '1'
    } catch { /* storage may be unavailable */ }

    if (reduce || alreadySeen) {
      onDone()
      return undefined
    }

    const timers = []
    const push = (fn, ms) => timers.push(window.setTimeout(fn, ms))

    breachLogs.forEach((line, i) => {
      push(() => setLines((current) => [...current.slice(-4), line]), 50 + i * 110)
    })
    push(() => setProgress(58), 180)
    push(() => setProgress(90), 340)

    push(() => {
      setPhase('revive')
      setLines([])
    }, 380)
    reviveLogs.forEach((line, i) => {
      push(() => setLines((current) => [...current.slice(-4), line]), 420 + i * 120)
    })
    push(() => setProgress(100), 660)
    push(() => setPhase('online'), 700)
    push(finish, 900)

    return () => timers.forEach(clearTimeout)
  }, [finish, onDone, reduce])

  useEffect(() => {
    if (reduce) return undefined
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [reduce])

  if (reduce) return null

  const reviving = phase === 'revive' || phase === 'online'

  return (
    <motion.div
      className={`preloader cinema-preloader${reviving ? ' reviving' : ''}`}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="cinema-noise" aria-hidden="true" />
      <div className="cinema-scan" aria-hidden="true" />
      <div className="cinema-vignette" aria-hidden="true" />

      <div className="cinema-frame panel">
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        <div className="cinema-topbar">
          <span className="cinema-dot red" /><span className="cinema-dot yellow" /><span className="cinema-dot green" />
          <span className="cinema-title">NEURAL_OS // SECURE_BOOT</span>
          <span className={`cinema-state ${reviving ? 'ok' : 'warn'}`}>
            {reviving ? 'OPERATOR OVERRIDE' : 'INTRUSION SCAN'}
          </span>
        </div>

        <div className="cinema-body">
          <div className="cinema-left">
            <p className="cinema-kicker">{reviving ? '// CODER ENTRY' : '// UNAUTHORIZED ACCESS ATTEMPT'}</p>
            <h1 className="cinema-headline">
              {reviving ? <>CODER<br /><em>REVIVED IT</em></> : <>BREACHING<br /><em>THE CORE</em></>}
            </h1>
            <p className="cinema-sub">
              {reviving
                ? 'Biswajit Nayek entered the command line. Clean code injected. System rebuilding.'
                : 'Someone is probing the neural interface. Firewalls flickering. Can the system hold?'}
            </p>

            <div className="cinema-progress">
              <div className="cinema-progress-head">
                <span>{reviving ? 'RESTORE PROGRESS' : 'SYSTEM INTEGRITY'}</span>
                <b>{progress}%</b>
              </div>
              <div className="cinema-track"><i style={{ width: `${progress}%` }} /></div>
            </div>

            <div className="cinema-actions">
              <button className="btn btn-primary" onClick={finish}>SKIP INTRO</button>
              <span className="cinema-hint">{reviving ? 'RESTORING EXPERIENCE...' : 'CINEMATIC ENTRY // UNDER A SECOND'}</span>
            </div>
          </div>

          <div className="cinema-right">
            <div className="cinema-terminal">
              <div className="cinema-terminal-head">
                <span>{reviving ? 'revive.sh' : 'intrusion.log'}</span>
                <span>{reviving ? 'root@bn-neural' : 'unknown@remote'}</span>
              </div>
              <div className="cinema-log">
                {lines.map((line, i) => (
                  <div key={`${line}-${i}`} className={`cinema-line${line.includes('OK') || line.includes('ACCEPTED') ? ' ok' : ''}`}>
                    {line}
                  </div>
                ))}
                <div className="cinema-line cursor">{reviving ? '> restoring experience_' : '> tracing signal_'}</div>
              </div>
            </div>

            <div className="cinema-matrix" aria-hidden="true">
              {Array.from({ length: 54 }, (_, i) => (
                <span key={i} style={{ '--d': `${(i % 9) * 0.12}s`, '--h': `${20 + (i * 17 % 80)}%`, opacity: 0.5 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
