import type { Closure, ClosureFilter, ClosurePayload, ClosureSummary } from './closure'

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'

export type ClosuresStore = {
  closures: ClosureSummary[]
  status: RequestStatus
  error: string | null
  saving: boolean
  filter: ClosureFilter
  fetchClosures: (filter?: ClosureFilter) => Promise<void>
  saveClosure: (payload: ClosurePayload) => Promise<Closure | null>
  clearError: () => void
}
