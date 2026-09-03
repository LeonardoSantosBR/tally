import type { Products } from './products'

export type ClosureProduct = Products & {
  lineTotal: number
}

/** Item da listagem do historico: sem `products`, para a lista ficar leve. */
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

/** Payload do POST. `total`/`totalItems` sao calculados no servidor. */
export type ClosurePayload = {
  responsibles: string
  products: Products[]
  date?: string
}

export type ClosureListResponse = {
  count: number
  results: ClosureSummary[]
}
