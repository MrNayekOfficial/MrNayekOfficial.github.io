import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const breachLogs = [
  '> BOOTING NEURAL INTERFACE...',
  '> LOADING VISUAL CORE... OK',
  '> MOUNTING IDENTITY ORBITS... OK',
  '> HANDSHAKE: GITHUB SIGNAL... OK',
  '> WARNING: UNAUTHORIZED PACKET DETECTED',
  '> FIREWALL: INTEGRITY CHECK FAILED',
  '> ALERT: SYSTEM BREACH IN PROGRESS',
  '> TRACE: UNKNOWN SIGNAL OVERRIDING UI',
  '> CRITICAL: DISPLAY MATRIX FRACTURING...',
]

const reviveLogs = [
  '> OPERATOR DETECTED: BISWAJIT NAYEK',
  '> ACCESS KEY: HUMAN_INTENT // ACCEPTED',
  '> INJECTING CLEAN RUNTIME...',
  '> REBUILDING VISUAL MATRIX...',
  '> RESTORING ORBITS: 03/03 ONLINE',
  '> SYSTEM STATUS: STABLE',
]

export default function Preloader({ onDone, reduce }) {
  const [phase, setPhase] = useState(reduce ? 'done' : 'breach') // breach | broken | revive | online | done
  const [lines, setLines] = useState([])
  const [progress, setProgress] = useState(0)
  const [glitch, setGlitch] = useState(false)

  useMemo(() => (phase === 'revive' || phase === 'online' ? reviveLogs : breachLogs), [phase])

  useEffect(() => {
    if (reduce) { onDone(); return undefined }
    const timers = []
    const push = (fn, ms) => { timers.push(window.setTimeout(fn, ms)) }

    // Breach phase
    breachLogs.forEach((line, i) => push(() => setLines((l) => [...l.slice(-7), line]), 280 + i * 340))
    push(() => setProgress(38), 500)
    push(() => setProgress(64), 1400)
    push(() => setGlitch(true), 2300)
    push(() => setProgress(91), 2500)
    push(() => setPhase('broken'), 3200)

    // Revive phase
    push(() => { setPhase('revive'); setGlitch(false); setLines([]); setProgress(24) }, 4500)
    reviveLogs.forEach((line, i) => push(() => setLines((l) => [...l.slice(-6), line]), 4700 + i * 360))
    push(() => setProgress(58), 5400)
    push(() => setProgress(86), 6200)
    push(() => setProgress(100), 6900)
    push(() => setPhase('online'), 7200)
    push(() => onDone(), 7900)

    return () => timers.forEach(clearTimeout)
  }, [onDone, reduce])

  useEffect(() => {
    if (reduce) return undefined
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [reduce])

  if (reduce) return null

  const broken = phase === 'broken'
  const reviving = phase === 'revive' || phase === 'online'

  return (
    <motion.div
      className={`preloader cinema-preloader${broken ? ' broken' : ''}${reviving ? ' reviving' : ''}`}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="cinema-noise" aria-hidden="true" />
      <div className="cinema-scan" aria-hidden="true" />
      <div className="cinema-vignette" aria-hidden="true" />
      {glitch && <div className="cinema-glitch" aria-hidden="true"><span /><span /><span /></div>}

      <div className="cinema-frame panel">
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        <div className="cinema-topbar">
          <span className="cinema-dot red" /><span className="cinema-dot yellow" /><span className="cinema-dot green" />
          <span className="cinema-title">NEURAL_OS // SECURE_BOOT</span>
          <span className={`cinema-state ${broken ? 'danger' : reviving ? 'ok' : 'warn'}`}>
            {broken ? 'BREACH DETECTED' : reviving ? 'OPERATOR OVERRIDE' : 'INTRUSION SCAN'}
          </span>
        </div>

        <div className="cinema-body">
          <div className="cinema-left">
            <p className="cinema-kicker">
              {broken ? '// CRITICAL FAILURE' : reviving ? '// CODER ENTRY' : '// UNAUTHORIZED ACCESS ATTEMPT'}
            </p>
            <h1 className="cinema-headline">
              {broken ? <>SYSTEM<br /><em>COMPROMISED</em></> : reviving ? <>CODER<br /><em>REVIVED IT</em></> : <>BREACHING<br /><em>THE CORE</em></>}
            </h1>
            <p className="cinema-sub">
              {broken
                ? 'Visual matrix fractured. Signal lost. Waiting for human override...'
                : reviving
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
              <button className="btn btn-primary" onClick={onDone}>SKIP INTRO</button>
              <span className="cinema-hint">{broken ? 'AWAITING OVERRIDE...' : reviving ? 'RESTORING EXPERIENCE...' : 'CINEMATIC ENTRY // SOUND AVAILABLE INSIDE'}</span>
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
                  <div key={`${line}-${i}`} className={`cinema-line${line.includes('WARNING') || line.includes('ALERT') || line.includes('CRITICAL') || line.includes('FAILED') ? ' danger' : line.includes('OK') || line.includes('ONLINE') || line.includes('STABLE') || line.includes('ACCEPTED') ? ' ok' : ''}`}>
                    {line}
                  </div>
                ))}
                <div className="cinema-line cursor">{reviving ? '> restoring experience_' : '> tracing signal_'}</div>
              </div>
            </div>

            <div className="cinema-matrix" aria-hidden="true">
              {Array.from({ length: 54 }, (_, i) => (
                <span key={i} style={{ '--d': `${(i % 9) * 0.12}s`, '--h': `${20 + (i * 17 % 80)}%`, opacity: broken ? 0.8 : 0.45 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
