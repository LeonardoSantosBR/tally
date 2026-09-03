const BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api').replace(
  /\/$/,
  '',
)

const API_KEY = import.meta.env.VITE_API_KEY ?? ''

export class ApiError extends Error {
  status: number
  /** Erros por campo devolvidos pelo DRF, quando houver. */
  fields?: Record<string, string[]>

  constructor(message: string, status: number, fields?: Record<string, string[]>) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

type RequestOptions = {
  method?: string
  body?: unknown
  signal?: AbortSignal
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, signal } = options

  const headers: Record<string, string> = {}

  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (API_KEY) headers['X-API-Key'] = API_KEY

  let response: Response

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      signal,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new ApiError('Nao foi possivel falar com o servidor.', 0)
  }

  if (response.status === 204) return undefined as T

  const payload = await response.json().catch(() => null)

  if (!response.ok) {
    const detail =
      (payload as { detail?: string } | null)?.detail ?? 'Algo deu errado no servidor.'
    const fields = (payload as { errors?: Record<string, string[]> } | null)?.errors

    throw new ApiError(detail, response.status, fields)
  }

  return payload as T
}
