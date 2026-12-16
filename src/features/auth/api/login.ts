import { postJson } from '@/shared/api'
import type { AuthResult, LoginInput } from '../model/types'

/** Logs in a customer or staff user. */
export function loginUser(input: LoginInput): Promise<AuthResult> {
  return postJson<AuthResult>('/auth/login', input)
}
