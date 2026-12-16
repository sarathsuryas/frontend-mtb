import { postJson } from '@/shared/api'
import type { AcceptInvitationInput, AuthResult } from '../model/types'

/** Accepts a staff invitation and signs in. */
export function acceptInvitation(input: AcceptInvitationInput): Promise<AuthResult> {
  return postJson<AuthResult>('/auth/staff/invitation/accept', input)
}
