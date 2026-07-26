import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import '../styles/auth.css'

type AuthLayoutProps = {
  children: ReactNode
  headline: ReactNode
  copy: string
}

export function AuthLayout({ children, headline, copy }: AuthLayoutProps) {
  return (
    <div className="auth-shell">
      <div className="auth-arena" aria-hidden="true">
        <div className="auth-arena__beam" />
        <div className="auth-arena__ring" />
        <div className="auth-arena__ring auth-arena__ring--inner" />
        <div className="auth-arena__slash" />
      </div>

      <section className="auth-visual">
        <Link to="/" className="auth-brand" aria-label="Forge home">
          <span className="auth-brand__mark">F</span>
          <span className="auth-brand__name">Forge</span>
        </Link>

        <div className="auth-hero">
          <h1 className="auth-hero__title">{headline}</h1>
          <p className="auth-hero__copy">{copy}</p>
        </div>

        <div className="auth-meta">
          <span>
            <strong>120K+</strong> active players
          </span>
          <span>
            <strong>Live</strong> ranked queues
          </span>
        </div>
      </section>

      <section className="auth-panel">{children}</section>
    </div>
  )
}
