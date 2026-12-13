import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import Preloader, { INTRO_SEEN_KEY } from './components/Preloader'
import Cursor from './components/Cursor'
import WarpField from './components/WarpField'
import WarpOverlay from './components/WarpOverlay'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IdentitySystem from './components/IdentitySystem'
import About from './components/About'
import Skills from './components/Skills'
import BuildProtocol from './components/BuildProtocol'
import Projects from './components/Projects'
import SignalFeed from './components/SignalFeed'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { navLinks } from './data/cosmos'
import { jumpToId, scrollToId } from './lib/scroll'

export default function App() {
  const reduce = useReducedMotion()
  // Skip the intro entirely on repeat visits and for reduced motion; deciding
  // after mount would flash the overlay for a frame.
  const [loaded, setLoaded] = useState(() => {
    if (reduce) return true
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) === '1'
    } catch {
      return false
    }
  })
  const [active, setActive] = useState('home')
  const [warp, setWarp] = useState(null)
  const timers = useRef([])
  const finishLoading = useCallback(() => setLoaded(true), [])
  const warpLabel = navLinks.find((link) => link.id === warp)?.label || 'TRAVELING'

  useEffect(() => {
    if (reduce) return undefined
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 })
    window.__lenis = lenis
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      delete window.__lenis
      lenis.destroy()
    }
  }, [reduce])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [loaded])

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('neural:section', { detail: active }))
  }, [active])

  useEffect(() => {
    const onNavigate = (event) => {
      const { id } = event.detail
      if (!id || warp) return
      setWarp(id)
      window.dispatchEvent(new CustomEvent('neural:ping', { detail: 'warp' }))
      timers.current.push(
        window.setTimeout(() => jumpToId(id), 360),
        window.setTimeout(() => setWarp(null), 820),
      )
    }
    window.addEventListener('neural:navigate', onNavigate)
    return () => {
      window.removeEventListener('neural:navigate', onNavigate)
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
  }, [warp])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <AnimatePresence>
        {!loaded && <Preloader onDone={finishLoading} reduce={reduce} />}
      </AnimatePresence>

      <WarpField reduce={reduce} />
      <div className="hud-grid" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <Cursor />

      <Navbar active={active} reduce={reduce} />

      <div className="side-rail" aria-label="Section shortcuts">
        {navLinks.map((link) => (
          <button
            key={link.id}
            className={active === link.id ? 'active' : ''}
            onClick={() => scrollToId(link.id)}
            aria-label={`Go to ${link.label}`}
          >
            <span>{link.index} / {link.label}</span>
          </button>
        ))}
      </div>

      <main id="main-content">
        <Hero />
        <IdentitySystem />
        <About />
        <Skills />
        <BuildProtocol />
        <Projects />
        <SignalFeed />
        <Journey />
        <Contact />
      </main>

      <Footer />

      <AnimatePresence>
        {warp && <WarpOverlay label={warpLabel} />}
      </AnimatePresence>
    </div>
  )
}
