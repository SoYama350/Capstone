import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { LoginForm } from './LoginForm'
import { SignUpForm } from './SignUpForm'
import { ForgotPasswordModal } from './ForgotPasswordModal'
import { useTilt } from '../../hooks/useTilt'

type AuthMode = 'login' | 'signup'

export function AuthCard() {
  const [mode, setMode] = useState<AuthMode>('login')
  const [forgotOpen, setForgotOpen] = useState(false)
  const { ref, handleMouseMove, handleMouseLeave } = useTilt()

  return (
    <>
      <motion.div
        ref={ref}
        className="auth-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="auth-card-glow" aria-hidden="true" />

        <header className="auth-header">
          <motion.div
            className="auth-logo"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="48" height="48" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <polygon
                points="32,4 60,52 4,52"
                stroke="#D4AF37"
                strokeWidth="2"
                fill="rgba(212,175,55,0.15)"
              />
              <circle cx="32" cy="32" r="8" fill="#D4AF37" />
            </svg>
          </motion.div>
          <h1 className="auth-title">NEXUS</h1>
          <p className="auth-subtitle">Premium Gaming Platform</p>
        </header>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
            onClick={() => setMode('signup')}
          >
            Sign Up
          </button>
          <motion.div
            className="auth-tab-indicator"
            layout
            animate={{ x: mode === 'login' ? 0 : '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        </div>

        <div className="auth-form-container">
          <AnimatePresence mode="wait">
            {mode === 'login' ? (
              <LoginForm key="login" onForgotPassword={() => setForgotOpen(true)} />
            ) : (
              <SignUpForm key="signup" />
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <ForgotPasswordModal open={forgotOpen} onClose={() => setForgotOpen(false)} />
    </>
  )
}
