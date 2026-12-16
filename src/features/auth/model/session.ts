import type { AuthResult } from './types'

const STORAGE_KEY = 'mtb.auth'

function notifyAuthChanged(): void {
  try {
    window.dispatchEvent(new Event('auth-changed'))
  } catch {
    // Ignore if window is unavailable.
  }
}

/** Persists the session returned by the auth endpoints. */
export function saveSession(result: AuthResult): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result))
    notifyAuthChanged()
  } catch {
    // Persisting is best-effort; the current page keeps working without storage.
  }
}

/** Reads the persisted session, if any. */
export function loadSession(): AuthResult | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return null
    }

    const parsed: unknown = JSON.parse(raw)

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'accessToken' in parsed &&
      'user' in parsed
    ) {
      return parsed as AuthResult
    }

    return null
  } catch {
    return null
  }
}

/** Removes the persisted session. */
export function clearSession(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
    notifyAuthChanged()
  } catch {
    // Ignore storage failures.
  }
}
