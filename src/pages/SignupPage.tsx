import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout'

type SignupFields = {
  gamertag: string
  email: string
  password: string
  confirmPassword: string
}

type FieldErrors = Partial<Record<keyof SignupFields, string>>

export function SignupPage() {
  const [fields, setFields] = useState<SignupFields>({
    gamertag: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [accepted, setAccepted] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateField(key: keyof SignupFields, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }))
    setFieldErrors((prev) => ({ ...prev, [key]: undefined }))
    setError('')
    setSuccess('')
  }

  function validate(): boolean {
    const next: FieldErrors = {}

    if (fields.gamertag.trim().length < 3) {
      next.gamertag = 'Gamertag must be at least 3 characters.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (fields.password.length < 8) {
      next.password = 'Password must be at least 8 characters.'
    }
    if (fields.confirmPassword !== fields.password) {
      next.confirmPassword = 'Passwords do not match.'
    }

    setFieldErrors(next)

    if (!accepted) {
      setError('Accept the terms to create your account.')
      return false
    }

    return Object.keys(next).length === 0
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!validate()) return

    setSubmitting(true)

    // UI-only demo submit — wire to your auth API later
    await new Promise((resolve) => setTimeout(resolve, 800))
    setSuccess(`Account ready, ${fields.gamertag.trim()}. You can sign in now.`)
    setSubmitting(false)
  }

  return (
    <AuthLayout
      headline={
        <>
          Create your
          <br />
          <span>callsign.</span>
        </>
      }
      copy="Join Forge, claim a unique tag, and unlock ranked queues, clans, and cross-session progression."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <p className="auth-form__eyebrow">New player</p>
        <h2 className="auth-form__heading">Create account</h2>
        <p className="auth-form__sub">Set your tag and credentials to get in queue.</p>

        {error ? <p className="auth-alert">{error}</p> : null}
        {success ? <p className="auth-success">{success}</p> : null}

        <div className="auth-fields">
          <div className="auth-field">
            <label htmlFor="signup-gamertag">Gamertag</label>
            <input
              id="signup-gamertag"
              name="gamertag"
              type="text"
              autoComplete="username"
              placeholder="NightViper"
              value={fields.gamertag}
              onChange={(e) => updateField('gamertag', e.target.value)}
            />
            {fieldErrors.gamertag ? (
              <p className="auth-field__error">{fieldErrors.gamertag}</p>
            ) : null}
          </div>

          <div className="auth-field">
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@forge.gg"
              value={fields.email}
              onChange={(e) => updateField('email', e.target.value)}
            />
            {fieldErrors.email ? <p className="auth-field__error">{fieldErrors.email}</p> : null}
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={fields.password}
              onChange={(e) => updateField('password', e.target.value)}
            />
            {fieldErrors.password ? (
              <p className="auth-field__error">{fieldErrors.password}</p>
            ) : null}
          </div>

          <div className="auth-field">
            <label htmlFor="signup-confirm">Confirm password</label>
            <input
              id="signup-confirm"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Repeat password"
              value={fields.confirmPassword}
              onChange={(e) => updateField('confirmPassword', e.target.value)}
            />
            {fieldErrors.confirmPassword ? (
              <p className="auth-field__error">{fieldErrors.confirmPassword}</p>
            ) : null}
          </div>
        </div>

        <div className="auth-row">
          <label className="auth-check">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => {
                setAccepted(e.target.checked)
                setError('')
              }}
            />
            I agree to the Terms & Fair Play rules
          </label>
        </div>

        <button className="auth-submit" type="submit" disabled={submitting}>
          {submitting ? 'Creating…' : 'Join Forge'}
        </button>

        <div className="auth-divider">or</div>

        <div className="auth-providers">
          <button className="auth-provider" type="button">
            Discord
          </button>
          <button className="auth-provider" type="button">
            Steam
          </button>
        </div>

        <p className="auth-footer">
          Already enlisted?{' '}
          <Link className="auth-link" to="/login">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
