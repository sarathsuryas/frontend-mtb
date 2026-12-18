import type { AuthenticatedUser } from './types'

/** Returns the landing path for an authenticated user based on actor/role. */
export function getHomePathForUser(user: AuthenticatedUser): string {
  if (user.actor === 'customer') return '/home'

  switch (user.role) {
    case 'ADMIN':
      return '/admin/dashboard'
    case 'MANAGER':
      return '/manager/dashboard'
    case 'TICKET_STAFF':
      return '/staff/dashboard'
    default:
      return '/home'
  }
}
