import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { protocol } from '../data/cosmos'
import { Icon, SectionHeading } from './ui'

export default function BuildProtocol() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const trackX = useTransform(scrollYProgress, [0, 1], ['0%', '-66.666%'])

  return (
    <section id="protocol" ref={ref} className="section protocol-section">
      <div className="protocol-sticky">
        <SectionHeading
          index="05"
          eyebrow="BUILD PROTOCOL"
          title="HOW IDEAS"
          accent="BECOME REAL"
          note="Scroll sideways through the loop: understand deeply, design deliberately, ship early, then let reality refine the next version."
        />

        <div className="protocol-viewport">
          <motion.div className="protocol-track" style={reduce ? undefined : { x: trackX }}>
            {protocol.map((item, i) => (
              <motion.article
                key={item.code}
                className="protocol-card panel"
                initial={reduce ? false : { opacity: 0, y: 36, rotateY: -6 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="corner tl" /><span className="corner br" />
                <div className="protocol-top">
                  <span className="protocol-step">{item.step}</span>
                  <span className="protocol-code">{item.code}</span>
                </div>
                <div className="protocol-glyph">
                  {i === 0 && <Icon name="globe" size={26} />}
                  {i === 1 && <Icon name="cpu" size={26} />}
                  {i === 2 && <Icon name="send" size={26} />}
                  <span className="protocol-glyph-ring" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="protocol-details">
                  {item.detail.map((d) => <span key={d}>{d}</span>)}
                </div>
                <span className="protocol-foot">PHASE {item.step} / 03</span>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <div className="protocol-hud">
          <span>DRAG THE PAGE — THE CHAPTER MOVES WITH YOU</span>
          <div className="protocol-progress"><motion.i style={{ scaleX: scrollYProgress }} /></div>
          <span>01 → 03</span>
        </div>
      </div>
    </section>
  )
}
