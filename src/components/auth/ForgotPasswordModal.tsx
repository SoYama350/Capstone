import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth, getAuthErrorMessage } from '../../context/AuthContext'
import { isValidEmail, sanitizeInput } from '../../lib/validation'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

interface ForgotPasswordModalProps {
  open: boolean
  onClose: () => void
}

export function ForgotPasswordModal({ open, onClose }: ForgotPasswordModalProps) {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      setError('Email is required')
      return
    }
    if (!isValidEmail(email)) {
      setError('Enter a valid email address')
      return
    }

    setLoading(true)
    setError('')
    try {
      await resetPassword(sanitizeInput(email).toLowerCase())
      setSent(true)
      toast.success('Password reset email sent!')
    } catch (err) {
      const message = getAuthErrorMessage(err)
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setEmail('')
    setError('')
    setSent(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-title"
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="modal-close" onClick={handleClose} aria-label="Close">
              ×
            </button>

            <h2 id="forgot-title" className="modal-title">
              Reset Password
            </h2>
            <p className="modal-desc">
              Enter your email and we&apos;ll send you a reset link.
            </p>

            {sent ? (
              <motion.div
                className="success-banner"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Check your inbox for the reset link.
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={error}
                  placeholder="commander@nexus.gg"
                  autoFocus
                />
                <Button type="submit" loading={loading} className="btn-full">
                  Send Reset Link
                </Button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
