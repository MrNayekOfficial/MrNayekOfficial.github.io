import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [active, setActive] = useState(false)
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 850, damping: 48, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 850, damping: 48, mass: 0.35 })
  const rx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    document.body.classList.add('custom-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setActive(Boolean(e.target.closest('a, button, input, textarea, [data-cursor="hover"]')))
    }
    const leave = () => setVisible(false)
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => {
      document.body.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
    }
  }, [x, y])

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: sx, y: sy, marginLeft: -2.5, marginTop: -2.5, opacity: visible ? 1 : 0 }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: rx, y: ry, marginLeft: -17, marginTop: -17, opacity: visible ? 1 : 0 }}
        animate={{ scale: active ? 1.7 : 1, borderRadius: active ? '3px' : '50%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      />
    </>
  )
}
