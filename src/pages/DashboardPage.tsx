import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../hooks/useTheme'
import { useNavigate } from 'react-router-dom'

export function DashboardPage() {
  const { user, profile, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      toast.success('Logged out successfully')
      navigate('/')
    } catch {
      toast.error('Failed to log out')
    }
  }

  const displayName = profile?.username ?? user?.displayName ?? 'Player'
  const avatar = profile?.photoURL ?? user?.photoURL ?? ''

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <svg width="32" height="32" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <polygon points="32,4 60,52 4,52" stroke="#D4AF37" strokeWidth="2" fill="rgba(212,175,55,0.15)" />
            <circle cx="32" cy="32" r="8" fill="#D4AF37" />
          </svg>
          <span>NEXUS</span>
        </div>
        <div className="dashboard-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <motion.main
        className="dashboard-main"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="dashboard-welcome">
          {avatar && (
            <motion.img
              src={avatar}
              alt={`${displayName}'s avatar`}
              className="dashboard-avatar"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />
          )}
          <h1>Welcome, {displayName}</h1>
          <p className="dashboard-email">{profile?.email ?? user?.email}</p>
          {!user?.emailVerified && (
            <p className="verify-notice">Please verify your email address.</p>
          )}
        </div>

        <div className="dashboard-stats">
          <motion.div className="stat-card" whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(212,175,55,0.15)' }}>
            <span className="stat-label">Role</span>
            <span className="stat-value">{profile?.role ?? 'user'}</span>
          </motion.div>
          <motion.div className="stat-card" whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(212,175,55,0.15)' }}>
            <span className="stat-label">Status</span>
            <span className="stat-value online">Online</span>
          </motion.div>
          <motion.div className="stat-card" whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(212,175,55,0.15)' }}>
            <span className="stat-label">Member Since</span>
            <span className="stat-value">
              {profile?.createdAt
                ? new Date(profile.createdAt.toDate?.() ?? profile.createdAt).toLocaleDateString()
                : '—'}
            </span>
          </motion.div>
        </div>
      </motion.main>
    </div>
  )
}
