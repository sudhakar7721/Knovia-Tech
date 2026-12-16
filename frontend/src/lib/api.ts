// Centralised API client. In development Vite proxies /api to Flask;
// in production the frontend can use VITE_API_URL or the same-origin Flask host.
const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.trim().replace(/\/$/, '') || ''

export class ApiError extends Error {
  status: number
  fields: Record<string, string>
  constructor(message: string, status: number, fields: Record<string, string> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

type ApiOptions = { method?: string; body?: unknown; signal?: AbortSignal }

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const hasBody = options.body !== undefined
  let response: Response

  try {
    response = await fetch(`${BASE}/api${path.startsWith('/') ? path : `/${path}`}`, {
      method: options.method ?? (hasBody ? 'POST' : 'GET'),
      credentials: 'include',
      headers: hasBody ? { Accept: 'application/json', 'Content-Type': 'application/json' } : { Accept: 'application/json' },
      body: hasBody ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    })
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') throw cause
    throw new ApiError('Cannot reach the Knovia Tech server. Make sure the backend is running at http://127.0.0.1:5000.', 0)
  }

  const contentType = response.headers.get('content-type') || ''
  const data: any = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : null

  if (!response.ok) {
    const message = typeof data?.error === 'string'
      ? data.error
      : `The server returned an unexpected response (${response.status}).`
    throw new ApiError(message, response.status, data?.fields && typeof data.fields === 'object' ? data.fields : {})
  }

  if (!contentType.includes('application/json')) {
    throw new ApiError('The server response was not JSON. Check the Vite API proxy and Flask backend.', response.status)
  }

  return data as T
}
