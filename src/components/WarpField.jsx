import { useEffect, useRef } from 'react'

const colors = {
  home: ['84,214,224', '154,134,232'],
  identity: ['154,134,232', '84,214,224'],
  about: ['84,214,224', '232,165,111'],
  skills: ['232,165,111', '84,214,224'],
  protocol: ['154,134,232', '84,214,224'],
  projects: ['84,214,224', '217,138,166'],
  signal: ['169,201,122', '232,165,111'],
  journey: ['217,138,166', '154,134,232'],
  contact: ['232,165,111', '84,214,224'],
}

export default function WarpField({ reduce }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (reduce) return undefined
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let frame
    let intensity = 0
    let lastScroll = window.scrollY
    let pointerX = 0
    let pointerY = 0
    let palette = colors.home
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random(), y: Math.random(), speed: 0.0004 + Math.random() * 0.0011, size: Math.random() * 1.6 + 0.4,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastScroll)
      lastScroll = window.scrollY
      intensity = Math.min(1, Math.max(intensity, delta / 140))
    }
    const onWarp = () => { intensity = 1 }
    const onPointer = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onSection = (e) => { palette = colors[e.detail] || colors.home }

    const draw = (time) => {
      intensity *= 0.955
      ctx.clearRect(0, 0, width, height)

      const horizon = height * 0.4 - pointerY * 18
      const vpX = width / 2 + pointerX * 34
      const bottom = height * 1.08
      const drift = (time * 0.00006 + window.scrollY * 0.00035) % 1

      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineWidth = 1

      // converging floor lines
      for (let i = -14; i <= 14; i += 1) {
        const x = width / 2 + (i / 14) * width * 1.25
        ctx.beginPath()
        ctx.moveTo(vpX, horizon)
        ctx.lineTo(x, bottom)
        ctx.strokeStyle = `rgba(${palette[i % 2 ? 1 : 0]},${0.035 + intensity * 0.1})`
        ctx.stroke()
      }

      // receding floor rows
      for (let j = 0; j < 18; j += 1) {
        const z = (j + drift) / 18
        const y = horizon + (bottom - horizon) * Math.pow(z, 2.3)
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.strokeStyle = `rgba(${palette[j % 2 ? 0 : 1]},${0.02 + intensity * 0.09})`
        ctx.stroke()
      }

      // expanding warp rings at the vanishing point
      for (let r = 0; r < 4; r += 1) {
        const radius = 34 + ((time * 0.035 + r * 90 + window.scrollY * 0.02) % 360)
        ctx.beginPath()
        ctx.ellipse(vpX, horizon, radius, radius * 0.38, 0, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${palette[r % 2]},${(0.05 + intensity * 0.12) * (1 - radius / 420)})`
        ctx.stroke()
      }

      // drifting signal particles
      particles.forEach((p) => {
        p.y = (p.y + p.speed * (1 + intensity * 4)) % 1
        const y = horizon + Math.pow(p.y, 2.1) * (bottom - horizon)
        const x = vpX + (p.x - 0.5) * width * (0.15 + p.y * 1.4)
        ctx.fillStyle = `rgba(${palette[p.size > 1 ? 0 : 1]},${0.06 + intensity * 0.18})`
        ctx.fillRect(x, y, p.size, p.size)
      })

      if (intensity > 0.15) {
        ctx.globalAlpha = intensity * 0.22
        ctx.fillStyle = `rgba(${palette[0]},0.5)`
        ctx.fillRect(0, horizon + Math.sin(time * 0.02) * 30, width, 1)
        ctx.fillStyle = `rgba(${palette[1]},0.5)`
        ctx.fillRect(0, horizon - Math.sin(time * 0.02) * 30 + 2, width, 1)
      }

      ctx.restore()
      frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('neural:navigate', onWarp)
    window.addEventListener('neural:section', onSection)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('neural:navigate', onWarp)
      window.removeEventListener('neural:section', onSection)
    }
  }, [reduce])

  return <canvas ref={canvasRef} className="warp-field" aria-hidden="true" />
}
