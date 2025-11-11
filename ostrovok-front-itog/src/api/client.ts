export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://178.215.238.184:8000'

type JsonBody = Record<string, unknown>

// Token management
const TOKEN_KEY = 'auth_token'

export function setAuthToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY)
}

// Set the token you provided
setAuthToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyIiwiZXhwIjoxNzU5MzU3ODk3fQ.1XFQTyyfzLLE-Y0etOgdrQN0QkxS21PdD-i2Iu-4qp0')

export async function apiRequest<TResponse>(
  path: string,
  options: {
    method?: HttpMethod
    json?: JsonBody
    headers?: Record<string, string>
    signal?: AbortSignal
  } = {}
): Promise<TResponse> {
  const { method = 'GET', json, headers = {}, signal } = options

  const token = getAuthToken()
  const init: RequestInit = {
    method,
    headers: {
      ...(json ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...headers,
    },
    body: json ? JSON.stringify(json) : undefined,
    signal,
  }

  const res = await fetch(`${API_BASE_URL}${path}`, init)
  const contentType = res.headers.get('content-type') || ''

  let data: unknown = null
  if (contentType.includes('application/json')) {
    data = await res.json()
  } else {
    data = await res.text()
  }

  if (!res.ok) {
    console.error('API Error:', { status: res.status, data });
    throw new Error(
      typeof data === 'string'
        ? data
        : (data as any)?.detail?.[0]?.msg ?? `Request failed with ${res.status}`
    )
  }

  return data as TResponse
}

export async function apiUpload<TResponse>(
  path: string,
  formData: FormData,
  options: { method?: HttpMethod; signal?: AbortSignal } = {}
): Promise<TResponse> {
  const { method = 'POST', signal } = options

  const token = getAuthToken()
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    body: formData,
    headers: {
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    },
    signal,
  })

  const data = await res.json()
  if (!res.ok) {
    throw new Error((data as any)?.detail?.[0]?.msg ?? `Upload failed ${res.status}`)
  }
  return data as TResponse
}


