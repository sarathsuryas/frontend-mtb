import { postJsonAuth } from '@/shared/api'
import type { CreateInvitationInput } from '../model/types'

/** Creates a staff invitation and emails it (requires Bearer token). */
export function inviteStaff(input: CreateInvitationInput, token: string): Promise<unknown> {
  return postJsonAuth<unknown>('/auth/staff/invitation', input, token)
}