import { useState } from 'react'
import type { ChangeEvent, SubmitEvent } from 'react'
import { Link } from 'react-router-dom'
import { useRegister } from '../hooks/useRegister'
import type { RegisterCustomerInput } from '../model/types'
import './RegisterForm.css'

type FieldName = keyof RegisterCustomerInput
type FieldErrors = Partial<Record<FieldName, string>>

const EMPTY_FORM: RegisterCustomerInput = {
  name: '',
  email: '',
  phone: '',
  password: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+?[0-9]{6,14}$/

/** Validation mirrors the backend RegisterCustomerDto rules. */
function validate(values: RegisterCustomerInput): FieldErrors {
  const errors: FieldErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const phone = values.phone.trim()

  if (name.length < 1 || name.length > 100) {
    errors.name = 'Enter your name (1-100 characters).'
  }

  if (email.length > 150 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address (max 150 characters).'
  }

  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Enter a valid phone number, e.g. +919876543210.'
  }

  if (values.password.length < 8 || values.password.length > 72) {
    errors.password = 'Password must be 8-72 characters.'
  }

  return errors
}

interface FieldProps {
  name: FieldName
  label: string
  type: 'text' | 'email' | 'tel' | 'password'
  value: string
  autoComplete: string
  placeholder: string
  hint?: string
  error?: string
  disabled: boolean
  onChange: (value: string) => void
}

function Field({
  name,
  label,
  type,
  value,
  autoComplete,
  placeholder,
  hint,
  error,
  disabled,
  onChange,
}: FieldProps) {
  const descriptionId = error ? `${name}-error` : hint ? `${name}-hint` : undefined

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.target.value)
  }

  return (
    <div className="register-field">
      <label className="register-label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="register-input"
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={descriptionId}
        onChange={handleChange}
      />
      {error ? (
        <span id={`${name}-error`} className="register-error">
          {error}
        </span>
      ) : hint ? (
        <span id={`${name}-hint`} className="register-hint">
          {hint}
        </span>
      ) : null}
    </div>
  )
}

export function RegisterForm() {
  const [values, setValues] = useState<RegisterCustomerInput>(EMPTY_FORM)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const { status, error, details, session, register, reset } = useRegister()

  const submitting = status === 'submitting'

  function updateField(field: FieldName, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }))
    setFieldErrors((previous) => {
      if (!previous[field]) {
        return previous
      }
      return { ...previous, [field]: undefined }
    })
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const errors = validate(values)
    setFieldErrors(errors)

    if (Object.keys(errors).length > 0) {
      return
    }

    await register({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      password: values.password,
    })
  }

  if (status === 'success' && session) {
    return (
      <div className="register-card" role="status">
        <h1>You&apos;re in!</h1>
        <p className="register-success-copy">
          Welcome, {session.user.name}. Your customer account{' '}
          <strong>{session.user.email}</strong> is ready.
        </p>
        <button type="button" className="register-submit" onClick={reset}>
          Register another account
        </button>
      </div>
    )
  }

  return (
    <form className="register-card" onSubmit={handleSubmit} noValidate>
      <header>
        <h1>Create your account</h1>
        <p className="register-success-copy">Book movie tickets in a few taps.</p>
      </header>

      {error ? (
        <div className="register-alert" role="alert">
          <p>{error}</p>
          {details.length > 1 ? (
            <ul>
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <Field
        name="name"
        label="Full name"
        type="text"
        value={values.name}
        autoComplete="name"
        placeholder="Jane Doe"
        error={fieldErrors.name}
        disabled={submitting}
        onChange={(value) => updateField('name', value)}
      />
      <Field
        name="email"
        label="Email"
        type="email"
        value={values.email}
        autoComplete="email"
        placeholder="jane@example.com"
        error={fieldErrors.email}
        disabled={submitting}
        onChange={(value) => updateField('email', value)}
      />
      <Field
        name="phone"
        label="Phone"
        type="tel"
        value={values.phone}
        autoComplete="tel"
        placeholder="+919876543210"
        hint="Include your country code."
        error={fieldErrors.phone}
        disabled={submitting}
        onChange={(value) => updateField('phone', value)}
      />
      <Field
        name="password"
        label="Password"
        type="password"
        value={values.password}
        autoComplete="new-password"
        placeholder="At least 8 characters"
        hint="8-72 characters."
        error={fieldErrors.password}
        disabled={submitting}
        onChange={(value) => updateField('password', value)}
      />

      <button type="submit" className="register-submit" disabled={submitting}>
        {submitting ? 'Creating account...' : 'Create account'}
      </button>
      <p className="register-success-copy" style={{ margin: 0 }}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </form>
  )
}
