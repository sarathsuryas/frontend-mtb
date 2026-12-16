import { Link, useNavigate } from 'react-router-dom'
import { loadSession, useRefreshLogout } from '@/features/auth'

export default function HomePage() {
  const session = loadSession()
  const isAdmin = session?.user?.role === 'ADMIN'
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
        <h1>Home</h1>
        <p className="register-success-copy">
          Welcome{session?.user?.name ? `, ${session.user.name}` : ''}.
        </p>
      </header>
      {isAdmin ? (
        <Link to="/invite" className="register-submit" style={{ display: 'inline-block', textAlign: 'center', textDecoration: 'none', marginBottom: 8 }}>
          Invite staff
        </Link>
      ) : null}
      <button type="button" className="register-submit" onClick={handleLogout} disabled={loggingOut}>
        {loggingOut ? 'Logging out...' : 'Logout'}
      </button>
    </div>
  )
}
