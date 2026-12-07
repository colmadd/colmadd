/**
 * Base URL for the Express API.
 * - Local without env: Vite proxies /api → API
 * - Against hosted API: set VITE_API_BASE=https://colmadbe-eight.vercel.app
 */
const fromEnv = (import.meta.env.VITE_API_BASE as string | undefined)?.replace(/\/+$/, "")

export const API_BASE =
  fromEnv && fromEnv.length > 0
    ? fromEnv
    : ""

export function apiUrl(path: string) {
  const p = path.startsWith("/") ? path : `/${path}`
  return `${API_BASE}${p}`
}
