import { API_BASE_URL } from '../config/env'

/** Shape of a NestJS error response body. */
export interface ApiErrorBody {
  statusCode?: number
  message?: string | string[]
  error?: string
}

/** Normalized error thrown for failed API requests. */
export class ApiError extends Error {
  readonly status: number
  readonly details: string[]

  constructor(status: number, message: string, details: string[] = []) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  return typeof value === 'object' && value !== null && 'message' in value
}

function normalizeMessage(
  body: ApiErrorBody | null,
  fallback: string,
): { message: string; details: string[] } {
  if (!body || body.message === undefined) {
    return { message: fallback, details: [] }
  }

  if (Array.isArray(body.message)) {
    return { message: body.message[0] ?? fallback, details: body.message }
  }

  return { message: body.message, details: [] }
}

async function parseResponse<TResponse>(response: Response): Promise<TResponse> {
  if (response.status === 204) {
    return undefined as TResponse
  }

  const contentType = response.headers.get('content-type') ?? ''
  const payload: unknown = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null)

  if (!response.ok) {
    const { message, details } = normalizeMessage(
      isApiErrorBody(payload) ? payload : null,
      `Request failed (${response.status})`,
    )
    throw new ApiError(response.status, message, details)
  }

  return payload as TResponse
}

/**
 * Sends a JSON POST request and returns the parsed response body.
 * Throws ApiError for network failures and non-2xx responses.
 */
export async function postJson<TResponse>(path: string, body: unknown): Promise<TResponse> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Check your connection and try again.')
  }

  return parseResponse<TResponse>(response)
}

/**
 * Sends an authenticated JSON POST request (Bearer token).
 */
export async function postJsonAuth<TResponse>(
  path: string,
  body: unknown,
  token: string,
): Promise<TResponse> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Check your connection and try again.')
  }

  return parseResponse<TResponse>(response)
}
