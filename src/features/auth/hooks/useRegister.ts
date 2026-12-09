import { useState } from 'react'
import { ApiError } from '@/shared/api'
import { registerCustomer } from '../api/register'
import { saveSession } from '../model/session'
import type { AuthResult, RegisterCustomerInput } from '../model/types'

type RegisterStatus = 'idle' | 'submitting' | 'success'

export interface UseRegisterResult {
  status: RegisterStatus
  error: string | null
  details: string[]
  session: AuthResult | null
  register: (input: RegisterCustomerInput) => Promise<void>
  reset: () => void
}

export function useRegister(): UseRegisterResult {
  const [status, setStatus] = useState<RegisterStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [details, setDetails] = useState<string[]>([])
  const [session, setSession] = useState<AuthResult | null>(null)

  async function register(input: RegisterCustomerInput): Promise<void> {
    setStatus('submitting')
    setError(null)
    setDetails([])

    try {
      const result = await registerCustomer(input)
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

  return { status, error, details, session, register, reset }
}
