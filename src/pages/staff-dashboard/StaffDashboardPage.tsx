import { useNavigate } from 'react-router-dom'
import { loadSession, useRefreshLogout } from '@/features/auth'

export default function StaffDashboardPage() {
  const session = loadSession()
  const navigate = useNavigate()
  const { logout, status } = useRefreshLogout()
  const loggingOut = status === 'working'

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="register-card">
      <header>
        <h1>Staff dashboard</h1>
        <p className="register-success-copy">
          Welcome{session?.user?.name ? `, ${session.user.name}` : ''}. You are signed in as TICKET_STAFF.
        </p>
      </header>
      <button type="button" className="register-submit" onClick={handleLogout} disabled={loggingOut}>
        {loggingOut ? 'Logging out...' : 'Logout'}
      </button>
    </div>
  )
}
