import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth, getAuthErrorMessage } from '../../context/AuthContext'
import {
  validateSignUpForm,
  sanitizeInput,
  getPasswordStrength,
} from '../../lib/validation'
import { Input } from '../ui/Input'
import { PasswordInput } from '../ui/Input'
import { Button } from '../ui/Button'
import { Checkbox } from '../ui/Checkbox'
import { PasswordStrength } from '../ui/PasswordStrength'

export function SignUpForm() {
  const { signUp, loginWithGoogle } = useAuth()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const strength = getPasswordStrength(password)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validateSignUpForm(
      username,
      email,
      password,
      confirmPassword,
      termsAccepted,
    )
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setLoading(true)
    try {
      await signUp(sanitizeInput(username), sanitizeInput(email).toLowerCase(), password)
      setSuccess(true)
      toast.success('Account created! Check your email to verify.')
    } catch (err) {
      const message = getAuthErrorMessage(err)
      setErrors({ general: message })
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setLoading(true)
    try {
      await loginWithGoogle()
      setSuccess(true)
      toast.success('Signed in with Google!')
    } catch (err) {
      toast.error(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.form
      className="auth-form"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      noValidate
    >
      <AnimatePresence>
        {success && (
          <motion.div
            className="success-banner"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            ✓ Account created successfully
          </motion.div>
        )}
      </AnimatePresence>

      {errors.general && (
        <motion.div className="error-banner" role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {errors.general}
        </motion.div>
      )}

      <Input
        label="Username"
        autoComplete="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        error={errors.username}
        placeholder="PlayerOne"
      />

      <Input
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        placeholder="player@nexus.gg"
      />

      <PasswordInput
        label="Password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        placeholder="••••••••"
      />

      <PasswordStrength result={strength} visible={password.length > 0} />

      <PasswordInput
        label="Confirm Password"
        autoComplete="new-password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        error={errors.confirmPassword}
        placeholder="••••••••"
      />

      <Checkbox
        id="terms"
        label={
          <>
            I agree to the{' '}
            <a href="#" className="inline-link" onClick={(e) => e.preventDefault()}>
              Terms & Conditions
            </a>
          </>
        }
        checked={termsAccepted}
        onChange={setTermsAccepted}
        error={errors.terms}
      />

      <Button type="submit" loading={loading} className="btn-full">
        Create Account
      </Button>

      <div className="divider">
        <span>or sign up with</span>
      </div>

      <Button type="button" variant="secondary" loading={loading} className="btn-full btn-google" onClick={handleGoogle}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        Google
      </Button>
    </motion.form>
  )
}
