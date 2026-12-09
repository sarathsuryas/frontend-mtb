/**
 * Base URL for API requests. Defaults to the same-origin `/api` path, which
 * the Vite dev server proxies to the backend (see vite.config.ts).
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'
