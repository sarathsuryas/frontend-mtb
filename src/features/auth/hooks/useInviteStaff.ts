import { useState } from 'react'
import { ApiError } from '@/shared/api'
import { inviteStaff } from '../api/inviteStaff'
import { loadSession } from '../model/session'
import type { CreateInvitationInput } from '../model/types'

type InviteStatus = 'idle' | 'submitting' | 'success'

export interface UseInviteStaffResult {
  status: InviteStatus
  error: string | null
  details: string[]
  invite: (input: CreateInvitationInput) => Promise<void>
  reset: () => void
}

export function useInviteStaff(): UseInviteStaffResult {
  const [status, setStatus] = useState<InviteStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [details, setDetails] = useState<string[]>([])

  async function invite(input: CreateInvitationInput): Promise<void> {
    const session = loadSession()
    const token = session?.accessToken
    if (!token) {
      setError('Please log in first to send an invitation.')
      setDetails([])
      setStatus('idle')
      return
    }

    setStatus('submitting')
    setError(null)
    setDetails([])

    try {
      await inviteStaff(input, token)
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
  }

  return { status, error, details, invite, reset }
}