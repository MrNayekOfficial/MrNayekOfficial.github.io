import { useEffect, useState } from 'react'
import Icon from './Icon'

export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed right-6 bottom-6 z-50 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-600 to-fuchsia-600 text-white shadow-lg shadow-accent-500/40 transition-all duration-300 hover:-translate-y-1 ${
        show ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <Icon name="arrowUp" className="h-5 w-5" />
    </button>
  )
}
