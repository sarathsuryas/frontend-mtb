export type Actor = 'customer' | 'staff'

export type RoleName = 'ADMIN' | 'MANAGER' | 'TICKET_STAFF'

export interface AuthenticatedUser {
  id: number
  actor: Actor
  name: string
  email: string
  role?: RoleName
}

/** Session payload returned by register / login / refresh. */
export interface AuthResult {
  accessToken: string
  refreshToken: string
  tokenType: 'Bearer'
  expiresIn: string
  user: AuthenticatedUser
}

export interface RegisterCustomerInput {
  name: string
  email: string
  phone: string
  password: string
}

export interface LoginInput {
  actor: Actor
  email: string
  password: string
}

export interface CreateInvitationInput {
  email: string
  role: 'MANAGER' | 'TICKET_STAFF'
}

export interface AcceptInvitationInput {
  token: string
  name: string
  phone: string
  password: string
}

export interface RefreshTokenInput {
  refreshToken: string
}
