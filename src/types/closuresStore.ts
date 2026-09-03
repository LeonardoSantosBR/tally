import type { Closure, ClosurePayload, ClosureSummary } from './closure'

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'

export type ClosuresStore = {
  closures: ClosureSummary[]
  status: RequestStatus
  error: string | null
  saving: boolean
  fetchClosures: () => Promise<void>
  /** Retorna o fechamento criado, ou null se falhou (o erro fica no store). */
  saveClosure: (payload: ClosurePayload) => Promise<Closure | null>
  clearError: () => void
}
