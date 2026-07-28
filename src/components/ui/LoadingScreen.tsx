import { motion } from 'framer-motion'

export function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-label="Loading">
      <motion.div
        className="loading-logo"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <polygon
            points="32,4 60,52 4,52"
            stroke="#D4AF37"
            strokeWidth="2"
            fill="rgba(212,175,55,0.1)"
          />
          <circle cx="32" cy="32" r="8" fill="#D4AF37" />
        </svg>
      </motion.div>
      <motion.p
        className="loading-text"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        Initializing Nexus...
      </motion.p>
      <div className="loading-bar">
        <motion.div
          className="loading-bar-fill"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  )
}
