import type {
  ClosureProps,
  ClosureFilterProps,
  ClosureListResponseProps,
  ClosurePayloadProps,
} from '../types'
import { request } from './api'

export function listClosures(filter: ClosureFilterProps = {}, limit = 50, skip = 0) {
  const params = new URLSearchParams({ limit: String(limit), skip: String(skip) })

  if (filter.year !== undefined) {
    params.set('year', String(filter.year))
    if (filter.month !== undefined) params.set('month', String(filter.month))
  }

  return request<ClosureListResponseProps>(`/closures/?${params}`)
}

export function getClosure(id: string) {
  return request<ClosureProps>(`/closures/${id}/`)
}

export function createClosure(payload: ClosurePayloadProps) {
  return request<ClosureProps>('/closures/', { method: 'POST', body: payload })
}

export function deleteClosure(id: string) {
  return request<void>(`/closures/${id}/`, { method: 'DELETE' })
}
