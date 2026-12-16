import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAcceptInvitation } from '../hooks/useAcceptInvitation'
import './RegisterForm.css'

type Fields = {
  token: string
  name: string
  phone: string
  password: string
}

type FieldErr = Partial<Record<keyof Fields, string>>

const PHONE_PATTERN = /^\+?[0-9]{6,14}$/

function validate(v: Fields): FieldErr {
  const e: FieldErr = {}
  if (!v.token.trim()) e.token = 'Invitation token is required.'
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!PHONE_PATTERN.test(v.phone.trim())) {
    e.phone = 'Enter a valid phone number, e.g. +919876543210.'
  }
  if (v.password.length < 8 || v.password.length > 72) {
    e.password = 'Password must be 8-72 characters.'
  }
  return e
}

export function AcceptInvitationForm() {
  const [searchParams] = useSearchParams()
  const [values, setValues] = useState<Fields>({
    token: searchParams.get('token') ?? '',
    name: '',
    phone: '',
    password: '',
  })
  const [fieldErrors, setFieldErrors] = useState<FieldErr>({})
  const { status, error, details, session, accept, reset } = useAcceptInvitation()
  const submitting = status === 'submitting'

  function setField<K extends keyof Fields>(k: K, val: string) {
    setValues((prev) => ({ ...prev, [k]: val }))
    setFieldErrors((prev) => ({ ...prev, [k]: undefined }))
  }

  async function handleSubmit(ev: SubmitEvent<HTMLFormElement>) {
    ev.preventDefault()
    const e = validate(values)
    setFieldErrors(e)
    if (Object.keys(e).length > 0) return
    await accept({
      token: values.token.trim(),
      name: values.name.trim(),
      phone: values.phone.trim(),
      password: values.password,
    })
  }

  if (status === 'success' && session) {
    return (
      <div className="register-card" role="status">
        <h1>Staff account created</h1>
        <p className="register-success-copy">
          Welcome, {session.user.name} ({session.user.email}
          {session.user.role ? `, ${session.user.role}` : ''}).
        </p>
        <Link
          to="/home"
          className="register-submit"
          style={{ display: 'inline-block', textAlign: 'center', textDecoration: 'none' }}
        >
          Go to home
        </Link>
        <button type="button" className="register-submit" onClick={reset}>
          Accept another invite
        </button>
      </div>
    )
  }

  return (
    <form className="register-card" onSubmit={handleSubmit} noValidate>
      <header>
        <h1>Accept invitation</h1>
        <p className="register-success-copy">Use the token from your invitation email.</p>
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
        <label className="register-label" htmlFor="acc-token">
          Token
        </label>
        <textarea
          id="acc-token"
          className="register-input"
          rows={2}
          placeholder="Token from email"
          value={values.token}
          disabled={submitting}
          onChange={(e) => setField('token', e.target.value)}
        />
        {fieldErrors.token ? <span className="register-error">{fieldErrors.token}</span> : null}
      </div>

      <div className="register-field">
        <label className="register-label" htmlFor="acc-name">
          Full name
        </label>
        <input
          id="acc-name"
          className="register-input"
          type="text"
          autoComplete="name"
          placeholder="Sam Manager"
          value={values.name}
          disabled={submitting}
          onChange={(e) => setField('name', e.target.value)}
        />
        {fieldErrors.name ? <span className="register-error">{fieldErrors.name}</span> : null}
      </div>

      <div className="register-field">
        <label className="register-label" htmlFor="acc-phone">
          Phone
        </label>
        <input
          id="acc-phone"
          className="register-input"
          type="tel"
          autoComplete="tel"
          placeholder="+919876543210"
          value={values.phone}
          disabled={submitting}
          onChange={(e) => setField('phone', e.target.value)}
        />
        {fieldErrors.phone ? <span className="register-error">{fieldErrors.phone}</span> : null}
      </div>

      <div className="register-field">
        <label className="register-label" htmlFor="acc-password">
          Password
        </label>
        <input
          id="acc-password"
          className="register-input"
          type="password"
          autoComplete="new-password"
          placeholder="8-72 characters"
          value={values.password}
          disabled={submitting}
          onChange={(e) => setField('password', e.target.value)}
        />
        {fieldErrors.password ? <span className="register-error">{fieldErrors.password}</span> : null}
      </div>

      <button type="submit" className="register-submit" disabled={submitting}>
        {submitting ? 'Accepting...' : 'Accept invitation'}
      </button>
    </form>
  )
}
