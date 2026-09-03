import { useEffect, useState } from 'react'
import { FaArrowLeft } from 'react-icons/fa6'
import { getClosure } from '../../services'
import { useClosuresStore } from '../../stores'
import type { Closure } from '../../types'
import { formatBRL } from '../../utils'
import { HistoryDayCard } from './HistoryDayCard'

type Props = {
  onBack: () => void
}

export function History({ onBack }: Props) {
  const closures = useClosuresStore((state) => state.closures)
  const status = useClosuresStore((state) => state.status)
  const error = useClosuresStore((state) => state.error)
  const fetchClosures = useClosuresStore((state) => state.fetchClosures)

  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [details, setDetails] = useState<Record<string, Closure>>({})
  const [loadingDetailId, setLoadingDetailId] = useState<string | null>(null)

  useEffect(() => {
    fetchClosures()
  }, [fetchClosures])

  const handleToggle = async (id: string) => {
    if (expandedId === id) {
      setExpandedId(null)
      return
    }

    setExpandedId(id)
    if (details[id]) return

    setLoadingDetailId(id)

    try {
      const closure = await getClosure(id)

      setDetails((current) => ({ ...current, [id]: closure }))
    } catch(er) {
      console.log(er)
    } finally {
      setLoadingDetailId(null)
    }
  }

  const total = closures.reduce((accumulator, item) => accumulator + item.total, 0)

  return (
    <main className="h-screen overflow-hidden bg-slate-100 text-slate-900">
      <div className="mx-auto flex h-full w-full max-w-3xl flex-col px-4 py-6">
        <header className="mb-4 flex items-center gap-3 px-1">
          <button
            aria-label="Voltar"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-200"
            onClick={onBack}
            type="button"
          >
            <FaArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">Histórico</h1>
            {closures.length > 0 ? (
              <p className="text-sm text-slate-400">
                {closures.length}{' '}
                {closures.length === 1 ? 'dia fechado' : 'dias fechados'} ·{' '}
                {formatBRL(total)}
              </p>
            ) : null}
          </div>
        </header>

        <section className="min-h-0 flex-1 overflow-y-auto pr-1">
          {status === 'loading' ? (
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-20 animate-pulse rounded-3xl bg-white" />
              ))}
            </div>
          ) : status === 'error' ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center">
              <p className="text-sm text-slate-500">{error}</p>
              <button
                className="rounded-2xl bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
                onClick={() => fetchClosures()}
                type="button"
              >
                Tentar de novo
              </button>
            </div>
          ) : closures.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center text-sm text-slate-400">
              Nenhum dia fechado ainda.
            </div>
          ) : (
            <div className="space-y-2">
              {closures.map((closure) => (
                <HistoryDayCard
                  closure={closure}
                  detail={details[closure.id] ?? null}
                  expanded={expandedId === closure.id}
                  key={closure.id}
                  loadingDetail={loadingDetailId === closure.id}
                  onToggle={() => handleToggle(closure.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
