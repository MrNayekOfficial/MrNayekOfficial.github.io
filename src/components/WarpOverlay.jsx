import { motion } from 'framer-motion'

export default function WarpOverlay({ label }) {
  return (
    <motion.div
      className="warp-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
      aria-hidden="true"
    >
      <div className="warp-vortex">
        <span className="warp-ring r1" /><span className="warp-ring r2" /><span className="warp-ring r3" />
        <span className="warp-core" />
      </div>
      <div className="warp-copy">
        <span>DIMENSION SHIFT</span>
        <strong>{label}</strong>
        <i />
      </div>
      <div className="warp-scan" />
    </motion.div>
  )
}
