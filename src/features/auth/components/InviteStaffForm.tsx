import { useState } from 'react'
import type { ChangeEvent, SubmitEvent } from 'react'
import { useInviteStaff } from '../hooks/useInviteStaff'
import type { CreateInvitationInput } from '../model/types'
import './RegisterForm.css'

type InviteErrors = Partial<Record<'email' | 'role', string>>

export function InviteStaffForm() {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<'MANAGER' | 'TICKET_STAFF'>('MANAGER')
  const [fieldErrors, setFieldErrors] = useState<InviteErrors>({})
  const { status, error, details, invite, reset } = useInviteStaff()
  const submitting = status === 'submitting'

  function validate(): InviteErrors {
    const e: InviteErrors = {}
    if (!email.trim()) e.email = 'Email is required.'
    if (role !== 'MANAGER' && role !== 'TICKET_STAFF') e.role = 'Invalid role.'
    return e
  }

  async function handleSubmit(ev: SubmitEvent<HTMLFormElement>) {
    ev.preventDefault()
    const e = validate()
    setFieldErrors(e)
    if (Object.keys(e).length > 0) return
    const input: CreateInvitationInput = { email: email.trim(), role }
    await invite(input)
  }

  if (status === 'success') {
    return (
      <div className="register-card" role="status">
        <h1>Invitation sent</h1>
        <p className="register-success-copy">The staff invitation was created and emailed.</p>
        <button
          type="button"
          className="register-submit"
          onClick={() => {
            reset()
            setEmail('')
          }}
        >
          Invite another
        </button>
      </div>
    )
  }

  return (
    <form className="register-card" onSubmit={handleSubmit} noValidate>
      <header>
        <h1>Invite staff</h1>
        <p className="register-success-copy">Send an invitation (requires you to be logged in).</p>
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
        <label className="register-label" htmlFor="invite-email">
          Email
        </label>
        <input
          id="invite-email"
          className="register-input"
          type="email"
          placeholder="manager@example.com"
          value={email}
          disabled={submitting}
          onChange={(e) => {
            setEmail(e.target.value)
            setFieldErrors((prev) => ({ ...prev, email: undefined }))
          }}
        />
        {fieldErrors.email ? <span className="register-error">{fieldErrors.email}</span> : null}
      </div>

      <div className="register-field">
        <label className="register-label" htmlFor="invite-role">
          Role
        </label>
        <select
          id="invite-role"
          className="register-input"
          value={role}
          disabled={submitting}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => {
            setRole(e.target.value as 'MANAGER' | 'TICKET_STAFF')
            setFieldErrors((prev) => ({ ...prev, role: undefined }))
          }}
        >
          <option value="MANAGER">MANAGER</option>
          <option value="TICKET_STAFF">TICKET_STAFF</option>
        </select>
        {fieldErrors.role ? <span className="register-error">{fieldErrors.role}</span> : null}
      </div>

      <button type="submit" className="register-submit" disabled={submitting}>
        {submitting ? 'Sending...' : 'Send invitation'}
      </button>
    </form>
  )
}