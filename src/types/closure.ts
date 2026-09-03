import type { Products } from './products'

export type ClosureProduct = Products & {
  lineTotal: number
}

export type ClosureSummary = {
  id: string
  date: string
  closedAt: string
  responsibles: string
  total: number
  totalItems: number
}

export type Closure = ClosureSummary & {
  products: ClosureProduct[]
}

export type ClosurePayload = {
  responsibles: string
  products: Products[]
  date?: string
}

export type ClosureListResponse = {
  count: number
  results: ClosureSummary[]
}

export type ClosureFilter = {
  year?: number
  month?: number
}
