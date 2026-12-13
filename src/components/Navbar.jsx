import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { navLinks, profile } from '../data/cosmos'
import { Icon } from './ui'
import SoundToggle from './SoundToggle'
import { scrollToId } from '../lib/scroll'
import { asset } from '../lib/assets'

export default function Navbar({ active, reduce }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (id) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <button className="nav-logo" onClick={() => go('home')} style={{ background: 'none', border: 0, padding: 0, color: 'inherit' }}>
            <span className="nav-logo-glyph"><span /></span>
            <span className="nav-logo-text">
              BN<span style={{ color: 'var(--cyan)' }}>//</span>NEURAL
              <small>OS · V2.026</small>
            </span>
            <span className="sr-only">— back to home</span>
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.id}
                className={`nav-link${active === link.id ? ' active' : ''}`}
                onClick={() => go(link.id)}
                aria-current={active === link.id ? 'true' : undefined}
                style={{ background: 'none', border: 0, padding: '8px 0' }}
              >
                {link.label}
              </button>
            ))}
            <button className="btn btn-primary" onClick={() => go('contact')}>
              LET'S TALK <Icon name="arrow" size={13} />
            </button>
          </nav>

          <div className="nav-actions">
            <a className="btn nav-resume" href={asset(profile.resume)} target="_blank" rel="noreferrer">
              RÉSUMÉ <Icon name="download" size={12} />
            </a>
            <SoundToggle />
            <div className="nav-status">
              <i /> <span>ALL SYSTEMS ONLINE</span>
            </div>
          </div>

          <button
            className={`menu-toggle${open ? ' open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span /><span />
          </button>
        </div>
        <motion.div className="nav-progress" style={{ scaleX: progress }} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={reduce ? false : { opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); go(link.id) }}>
                {link.label} <small>{link.index}</small>
              </a>
            ))}
            <a href={asset(profile.resume)} target="_blank" rel="noreferrer">
              RÉSUMÉ <small>PDF</small>
            </a>
            <p className="mono dim" style={{ fontSize: 10, marginTop: 22 }}>
              {profile.location.toUpperCase()} · {profile.email}
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
