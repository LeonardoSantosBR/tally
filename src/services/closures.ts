import type {
  Closure,
  ClosureFilter,
  ClosureListResponse,
  ClosurePayload,
} from '../types'
import { request } from './api'

export function listClosures(filter: ClosureFilter = {}, limit = 50, skip = 0) {
  const params = new URLSearchParams({ limit: String(limit), skip: String(skip) })

  if (filter.year !== undefined) {
    params.set('year', String(filter.year))
    if (filter.month !== undefined) params.set('month', String(filter.month))
  }

  return request<ClosureListResponse>(`/closures/?${params}`)
}

export function getClosure(id: string) {
  return request<Closure>(`/closures/${id}/`)
}

export function createClosure(payload: ClosurePayload) {
  return request<Closure>('/closures/', { method: 'POST', body: payload })
}

export function deleteClosure(id: string) {
  return request<void>(`/closures/${id}/`, { method: 'DELETE' })
}
