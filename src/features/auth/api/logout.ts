import { postJson } from '@/shared/api'
import type { RefreshTokenInput } from '../model/types'

/** Logs out by revoking the refresh token (204). */
export function logoutUser(input: RefreshTokenInput): Promise<void> {
  return postJson<void>('/auth/logout', input)
}
