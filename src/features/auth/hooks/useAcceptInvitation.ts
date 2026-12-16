import { useState } from 'react'
import { ApiError } from '@/shared/api'
import { acceptInvitation } from '../api/acceptInvitation'
import { saveSession } from '../model/session'
import type { AcceptInvitationInput, AuthResult } from '../model/types'

type AcceptStatus = 'idle' | 'submitting' | 'success'

export interface UseAcceptInvitationResult {
  status: AcceptStatus
  error: string | null
  details: string[]
  session: AuthResult | null
  accept: (input: AcceptInvitationInput) => Promise<void>
  reset: () => void
}

export function useAcceptInvitation(): UseAcceptInvitationResult {
  const [status, setStatus] = useState<AcceptStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [details, setDetails] = useState<string[]>([])
  const [session, setSession] = useState<AuthResult | null>(null)

  async function accept(input: AcceptInvitationInput): Promise<void> {
    setStatus('submitting')
    setError(null)
    setDetails([])

    try {
      const result = await acceptInvitation(input)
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

  return { status, error, details, session, accept, reset }
}
