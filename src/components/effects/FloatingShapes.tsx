import { motion } from 'framer-motion'

const SHAPES = [
  { type: 'hex', size: 80, top: '10%', left: '8%', delay: 0 },
  { type: 'circle', size: 50, top: '70%', left: '85%', delay: 1 },
  { type: 'triangle', size: 60, top: '20%', left: '80%', delay: 2 },
  { type: 'square', size: 40, top: '80%', left: '15%', delay: 0.5 },
  { type: 'hex', size: 35, top: '50%', left: '5%', delay: 1.5 },
  { type: 'circle', size: 25, top: '40%', left: '92%', delay: 2.5 },
]

function ShapeIcon({ type }: { type: string }) {
  if (type === 'circle') {
    return <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" fill="none" />
  }
  if (type === 'square') {
    return <rect x="10" y="10" width="80" height="80" stroke="currentColor" strokeWidth="1" fill="none" />
  }
  if (type === 'triangle') {
    return <polygon points="50,5 95,90 5,90" stroke="currentColor" strokeWidth="1" fill="none" />
  }
  return (
    <polygon
      points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
    />
  )
}

export function FloatingShapes() {
  return (
    <div className="floating-shapes" aria-hidden="true">
      {SHAPES.map((shape, i) => (
        <motion.div
          key={i}
          className="floating-shape"
          style={{
            top: shape.top,
            left: shape.left,
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 8 + shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: shape.delay,
          }}
        >
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <ShapeIcon type={shape.type} />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
