import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'

const RegisterPage = lazy(() => import('./pages/register/RegisterPage'))
const LoginPage = lazy(() => import('./pages/login/LoginPage'))

function App() {
  return (
    <main className="app-shell">
      <Suspense fallback={<div className="register-card" role="status">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    </main>
  )
}

export default App