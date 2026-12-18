import { Suspense, lazy, useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { getHomePathForUser, loadSession } from '@/features/auth'
import type { AuthResult } from '@/features/auth'
import './App.css'

const RegisterPage = lazy(() => import('./pages/register/RegisterPage'))
const LoginPage = lazy(() => import('./pages/login/LoginPage'))
const InviteStaffPage = lazy(() => import('./pages/invite-staff/InviteStaffPage'))
const AcceptInvitationPage = lazy(() => import('./pages/accept-invitation/AcceptInvitationPage'))
const HomePage = lazy(() => import('./pages/home/HomePage'))
const AdminDashboardPage = lazy(() => import('./pages/admin-dashboard/AdminDashboardPage'))
const ManagerDashboardPage = lazy(() => import('./pages/manager-dashboard/ManagerDashboardPage'))
const StaffDashboardPage = lazy(() => import('./pages/staff-dashboard/StaffDashboardPage'))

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

  const user = session?.user ?? null
  const homePath = user ? getHomePathForUser(user) : '/login'
  const isAuthed = Boolean(user)
  const isAdmin = user?.role === 'ADMIN'
  const isManager = user?.role === 'MANAGER'
  const isTicketStaff = user?.role === 'TICKET_STAFF'

  return (
    <main className="app-shell">
      <Suspense fallback={<div className="register-card" role="status">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Navigate to={homePath} replace />} />
          <Route path="/login" element={isAuthed ? <Navigate to={homePath} replace /> : <LoginPage />} />
          <Route path="/register" element={isAuthed ? <Navigate to={homePath} replace /> : <RegisterPage />} />
          <Route
            path="/home"
            element={isAuthed ? <HomePage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/admin/dashboard"
            element={isAdmin ? <AdminDashboardPage /> : <Navigate to={homePath} replace />}
          />
          <Route
            path="/manager/dashboard"
            element={isManager ? <ManagerDashboardPage /> : <Navigate to={homePath} replace />}
          />
          <Route
            path="/staff/dashboard"
            element={isTicketStaff ? <StaffDashboardPage /> : <Navigate to={homePath} replace />}
          />
          <Route
            path="/invite"
            element={isAdmin ? <InviteStaffPage /> : <Navigate to={homePath} replace />}
          />
          <Route
            path="/accept-invitation"
            element={isAuthed ? <Navigate to={homePath} replace /> : <AcceptInvitationPage />}
          />
          <Route path="*" element={<Navigate to={homePath} replace />} />
        </Routes>
      </Suspense>
    </main>
  )
}

export default App