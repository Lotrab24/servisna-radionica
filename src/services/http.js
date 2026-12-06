import { ApiError } from "./ApiError"

const baseUrl = import.meta.env.VITE_API_URL

export async function request(path, options = {}) {
  const method = options.method ?? "GET"
  const headers = {
    ...(options.body && { "Content-Type": "application/json" }),
    ...options.headers,
  }

  const response = await fetch(`${baseUrl}${path}`, { ...options, headers }).catch((error) => {
    console.error(`Network error: ${method} ${path}`, error)
    throw new ApiError("Server unreachable", 0)
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    console.error(`HTTP ${response.status}: ${method} ${path}`, body)
    throw new ApiError(body.message ?? "Request failed", response.status, body.fields)
  }

  return response.status === 204 ? null : response.json()
}