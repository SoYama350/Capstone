import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LoadingScreen } from '../ui/LoadingScreen'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth()

  if (loading) return <LoadingScreen />

  if (!user) return <Navigate to="/" replace />

  return <>{children}</>
}

export function GuestRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth()

  if (loading) return <LoadingScreen />

  if (user) return <Navigate to="/dashboard" replace />

  return <>{children}</>
}
