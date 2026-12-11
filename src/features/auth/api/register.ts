import { postJson } from '@/shared/api'
import type { AuthResult, RegisterCustomerInput } from '../model/types'

/** Registers a customer and signs them in. */
export function registerCustomer(input: RegisterCustomerInput): Promise<AuthResult> {
  return postJson<AuthResult>('/auth/customer/register', input)
}
