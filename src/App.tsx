import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'
import { AuthProvider } from './context/AuthContext'
import { AuthPage } from './pages/AuthPage'
import { DashboardPage } from './pages/DashboardPage'
import { ProtectedRoute, GuestRoute } from './components/layout/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <GuestRoute>
                <AuthPage />
              </GuestRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0B1F3A',
            color: '#FFFFFF',
            border: '1px solid rgba(212, 175, 55, 0.3)',
          },
          success: { iconTheme: { primary: '#D4AF37', secondary: '#0B1F3A' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#0B1F3A' } },
        }}
      />
    </AuthProvider>
  )
}

export default App
