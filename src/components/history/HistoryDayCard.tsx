import { FaChevronDown, FaChevronRight } from 'react-icons/fa6'
import type { Closure, ClosureSummary } from '../../types'
import { formatBRL, formatDateLabel } from '../../utils'

type Props = {
  closure: ClosureSummary
  expanded: boolean
  detail: Closure | null
  loadingDetail: boolean
  onToggle: () => void
}

export function HistoryDayCard({
  closure,
  expanded,
  detail,
  loadingDetail,
  onToggle,
}: Props) {
  const itemsLabel = `${closure.totalItems} ${closure.totalItems === 1 ? 'item' : 'itens'}`

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <button
        aria-expanded={expanded}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
        onClick={onToggle}
        type="button"
      >
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-semibold text-slate-800">
            {formatDateLabel(closure.date)}
          </p>
          <p className="truncate text-sm text-slate-400">
            {itemsLabel} · {closure.responsibles}
          </p>
        </div>

        <p className="shrink-0 text-lg font-bold text-emerald-700">
          {formatBRL(closure.total)}
        </p>

        <span className="shrink-0 text-slate-400">
          {expanded ? <FaChevronDown /> : <FaChevronRight />}
        </span>
      </button>

      {expanded ? (
        <div className="border-t border-dashed border-slate-200 px-5 py-4">
          {loadingDetail ? (
            <p className="text-sm text-slate-400">Carregando itens...</p>
          ) : detail ? (
            detail.products.map((product) => (
              <div
                key={product.name}
                className="flex items-center justify-between py-1.5"
              >
                <p className="text-sm text-slate-700">
                  {product.name}{' '}
                  <span className="text-slate-400">{product.quantity}x</span>
                </p>
                <p className="text-sm font-semibold text-slate-800">
                  {formatBRL(product.lineTotal)}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-red-600">Nao foi possivel carregar os itens.</p>
          )}
        </div>
      ) : null}
    </div>
  )
}
