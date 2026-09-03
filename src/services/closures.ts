import type {
  Closure,
  ClosureListResponse,
  ClosurePayload,
} from '../types'
import { request } from './api'

export function listClosures(limit = 50, skip = 0) {
  return request<ClosureListResponse>(`/closures/?limit=${limit}&skip=${skip}`)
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
