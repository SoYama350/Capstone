import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout'

type LoginFields = {
  email: string
  password: string
}

export function LoginPage() {
  const [fields, setFields] = useState<LoginFields>({ email: '', password: '' })
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateField(key: keyof LoginFields, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }))
    setError('')
    setSuccess('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!fields.email.trim() || !fields.password.trim()) {
      setError('Enter your email and password to continue.')
      return
    }

    setSubmitting(true)
    setError('')
    setSuccess('')

    // UI-only demo submit — wire to your auth API later
    await new Promise((resolve) => setTimeout(resolve, 700))
    setSuccess(
      remember
        ? 'Signed in. Session will stay active on this device.'
        : 'Signed in. Session ends when you close the browser.',
    )
    setSubmitting(false)
  }

  return (
    <AuthLayout
      headline={
        <>
          Drop in.
          <br />
          <span>Own the lobby.</span>
        </>
      }
      copy="Sign in to queue ranked matches, track your loadout, and sync progress across every session."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <p className="auth-form__eyebrow">Player access</p>
        <h2 className="auth-form__heading">Welcome back</h2>
        <p className="auth-form__sub">Enter your credentials to rejoin the arena.</p>

        {error ? <p className="auth-alert">{error}</p> : null}
        {success ? <p className="auth-success">{success}</p> : null}

        <div className="auth-fields">
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@forge.gg"
              value={fields.email}
              onChange={(e) => updateField('email', e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={fields.password}
              onChange={(e) => updateField('password', e.target.value)}
            />
          </div>
        </div>

        <div className="auth-row">
          <label className="auth-check">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Stay signed in
          </label>
          <a className="auth-link" href="#forgot">
            Forgot password?
          </a>
        </div>

        <button className="auth-submit" type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Enter Forge'}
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
          New recruit?{' '}
          <Link className="auth-link" to="/signup">
            Create an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
