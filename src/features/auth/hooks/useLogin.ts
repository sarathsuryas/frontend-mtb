import { useState } from 'react'
import { ApiError } from '@/shared/api'
import { loginUser } from '../api/login'
import { saveSession } from '../model/session'
import type { AuthResult, LoginInput } from '../model/types'

type LoginStatus = 'idle' | 'submitting' | 'success'

export interface UseLoginResult {
  status: LoginStatus
  error: string | null
  details: string[]
  session: AuthResult | null
  login: (input: LoginInput) => Promise<void>
  reset: () => void
}

export function useLogin(): UseLoginResult {
  const [status, setStatus] = useState<LoginStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [details, setDetails] = useState<string[]>([])
  const [session, setSession] = useState<AuthResult | null>(null)

  async function login(input: LoginInput): Promise<void> {
    setStatus('submitting')
    setError(null)
    setDetails([])

    try {
      const result = await loginUser(input)
      saveSession(result)
      setSession(result)
      setStatus('success')
    } catch (cause) {
      if (cause instanceof ApiError) {
        setError(cause.message)
        setDetails(cause.details)
      } else {
        setError('Something went wrong. Please try again.')
      }
      setStatus('idle')
    }
  }

  function reset(): void {
    setStatus('idle')
    setError(null)
    setDetails([])
    setSession(null)
  }

  return { status, error, details, session, login, reset }
}
