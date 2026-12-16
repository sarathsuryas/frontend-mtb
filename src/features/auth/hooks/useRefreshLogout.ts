import { useState } from 'react'
import { ApiError } from '@/shared/api'
import { logoutUser } from '../api/logout'
import { clearSession, loadSession } from '../model/session'

type ActionStatus = 'idle' | 'working'

export interface UseRefreshLogoutResult {
  status: ActionStatus
  error: string | null
  details: string[]
  logout: () => Promise<void>
}

export function useRefreshLogout(): UseRefreshLogoutResult {
  const [status, setStatus] = useState<ActionStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [details, setDetails] = useState<string[]>([])

  async function logout(): Promise<void> {
    const current = loadSession()
    setStatus('working')
    setError(null)
    setDetails([])

    try {
      if (current?.refreshToken) {
        await logoutUser({ refreshToken: current.refreshToken })
      }
    } catch (cause) {
      if (cause instanceof ApiError) {
        setError(cause.message)
        setDetails(cause.details)
      } else {
        setError('Something went wrong while logging out. Please try again.')
      }
    } finally {
      clearSession()
      setStatus('idle')
    }
  }

  return { status, error, details, logout }
}
