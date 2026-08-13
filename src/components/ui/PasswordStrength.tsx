import { motion } from 'framer-motion'
import type { PasswordStrengthResult } from '../../lib/validation'

const STRENGTH_COLORS: Record<string, string> = {
  weak: '#ef4444',
  fair: '#f59e0b',
  good: '#22c55e',
  strong: '#d4af37',
}

interface PasswordStrengthProps {
  result: PasswordStrengthResult
  visible: boolean
}

export function PasswordStrength({ result, visible }: PasswordStrengthProps) {
  if (!visible) return null

  const color = STRENGTH_COLORS[result.label] ?? '#ef4444'
  const width = `${(result.score / 5) * 100}%`

  return (
    <div className="password-strength" aria-live="polite">
      <div className="strength-bar-track">
        <motion.div
          className="strength-bar-fill"
          initial={{ width: 0 }}
          animate={{ width, backgroundColor: color }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <span className="strength-label" style={{ color }}>
        {result.label.charAt(0).toUpperCase() + result.label.slice(1)}
      </span>
      <ul className="strength-checks">
        <li className={result.checks.length ? 'met' : ''}>8+ characters</li>
        <li className={result.checks.uppercase ? 'met' : ''}>Uppercase</li>
        <li className={result.checks.lowercase ? 'met' : ''}>Lowercase</li>
        <li className={result.checks.number ? 'met' : ''}>Number</li>
        <li className={result.checks.special ? 'met' : ''}>Special char</li>
      </ul>
    </div>
  )
}
