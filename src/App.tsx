import { Suspense, lazy, useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { loadSession } from '@/features/auth'
import type { AuthResult } from '@/features/auth'
import './App.css'

const RegisterPage = lazy(() => import('./pages/register/RegisterPage'))
const LoginPage = lazy(() => import('./pages/login/LoginPage'))
const InviteStaffPage = lazy(() => import('./pages/invite-staff/InviteStaffPage'))
const AcceptInvitationPage = lazy(() => import('./pages/accept-invitation/AcceptInvitationPage'))
const HomePage = lazy(() => import('./pages/home/HomePage'))

function App() {
  const [session, setSession] = useState<AuthResult | null>(() => loadSession())

  useEffect(() => {
    const sync = () => setSession(loadSession())
    window.addEventListener('storage', sync)
    window.addEventListener('auth-changed', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('auth-changed', sync)
    }
  }, [])

  const isAuthed = Boolean(session)
  const isAdmin = session?.user?.role === 'ADMIN'

  return (
    <main className="app-shell">
      <Suspense fallback={<div className="register-card" role="status">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Navigate to={isAuthed ? '/home' : '/login'} replace />} />
          <Route path="/login" element={isAuthed ? <Navigate to="/home" replace /> : <LoginPage />} />
          <Route path="/register" element={isAuthed ? <Navigate to="/home" replace /> : <RegisterPage />} />
          <Route
            path="/home"
            element={isAuthed ? <HomePage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/invite"
            element={isAdmin ? <InviteStaffPage /> : <Navigate to={isAuthed ? '/home' : '/login'} replace />}
          />
          <Route
            path="/accept-invitation"
            element={isAuthed ? <Navigate to="/home" replace /> : <AcceptInvitationPage />}
          />
          <Route path="*" element={<Navigate to={isAuthed ? '/home' : '/login'} replace />} />
        </Routes>
      </Suspense>
    </main>
  )
}

export default App