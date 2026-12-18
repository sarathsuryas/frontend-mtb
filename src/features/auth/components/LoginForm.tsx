import { useEffect, useState } from 'react'
import type { ChangeEvent, SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLogin } from '../hooks/useLogin'
import { getHomePathForUser } from '../model/redirectByRole'
import type { Actor, LoginInput } from '../model/types'
import './RegisterForm.css'

type LoginFieldErrors = Partial<Record<'email' | 'password' | 'actor', string>>

const EMPTY: LoginInput = {
  actor: 'customer',
  email: '',
  password: '',
}

export function LoginForm() {
  const [values, setValues] = useState<LoginInput>(EMPTY)
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({})
  const { status, error, details, session, login, reset } = useLogin()
  const navigate = useNavigate()
  const submitting = status === 'submitting'

  useEffect(() => {
    if (status === 'success' && session) {
      navigate(getHomePathForUser(session.user), { replace: true })
    }
  }, [status, session, navigate])

  function validate(v: LoginInput): LoginFieldErrors {
    const e: LoginFieldErrors = {}
    if (!v.email.trim()) e.email = 'Email is required.'
    if (!v.password) e.password = 'Password is required.'
    if (v.actor !== 'customer' && v.actor !== 'staff') e.actor = 'Select an actor.'
    return e
  }

  function update<K extends keyof LoginInput>(k: K, v: LoginInput[K]) {
    setValues((prev) => ({ ...prev, [k]: v }))
    setFieldErrors((prev) => ({ ...prev, [k]: undefined }))
  }

  async function handleSubmit(ev: SubmitEvent<HTMLFormElement>) {
    ev.preventDefault()
    const e = validate(values)
    setFieldErrors(e)
    if (Object.keys(e).length > 0) return
    await login({ actor: values.actor, email: values.email.trim(), password: values.password })
  }

  if (status === 'success' && session) {
    const destination = getHomePathForUser(session.user)
    return (
      <div className="register-card" role="status">
        <h1>Logged in</h1>
        <p className="register-success-copy">
          Welcome, {session.user.name} ({session.user.actor}
          {session.user.role ? `, ${session.user.role}` : ''}).
        </p>
        <Link to={destination} className="register-submit" style={{ display: 'inline-block', textAlign: 'center', textDecoration: 'none' }}>
          Continue
        </Link>
        <button type="button" className="register-submit" onClick={reset}>
          Log in again
        </button>
      </div>
    )
  }

  return (
    <form className="register-card" onSubmit={handleSubmit} noValidate>
      <header>
        <h1>Log in</h1>
        <p className="register-success-copy">Sign in as a customer or staff member.</p>
      </header>

      {error ? (
        <div className="register-alert" role="alert">
          <p>{error}</p>
          {details.length > 1 ? (
            <ul>
              {details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="register-field">
        <label className="register-label" htmlFor="login-actor">
          Actor
        </label>
        <select
          id="login-actor"
          className="register-input"
          value={values.actor}
          disabled={submitting}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => update('actor', e.target.value as Actor)}
        >
          <option value="customer">customer</option>
          <option value="staff">staff</option>
        </select>
        {fieldErrors.actor ? <span className="register-error">{fieldErrors.actor}</span> : null}
      </div>

      <div className="register-field">
        <label className="register-label" htmlFor="login-email">
          Email
        </label>
        <input
          id="login-email"
          className="register-input"
          type="email"
          autoComplete="email"
          placeholder="jane@example.com"
          value={values.email}
          disabled={submitting}
          onChange={(e) => update('email', e.target.value)}
        />
        {fieldErrors.email ? <span className="register-error">{fieldErrors.email}</span> : null}
      </div>

      <div className="register-field">
        <label className="register-label" htmlFor="login-password">
          Password
        </label>
        <input
          id="login-password"
          className="register-input"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={values.password}
          disabled={submitting}
          onChange={(e) => update('password', e.target.value)}
        />
        {fieldErrors.password ? <span className="register-error">{fieldErrors.password}</span> : null}
      </div>

      <button type="submit" className="register-submit" disabled={submitting}>
        {submitting ? 'Logging in...' : 'Log in'}
      </button>

      <p className="register-success-copy" style={{ margin: 0 }}>
        No account? <Link to="/register">Create one</Link>
      </p>
    </form>
  )
}
