import { useState } from 'react'

import { useMoneyEarnedStore, useProductsStore } from './stores'
import { getDateInfo } from './utils'
import type { Products } from './types'

type SummaryProps = {
  onBack: () => void
}

function buildSummaryMessage(
  dateLabel: string,
  formattedTotal: string,
  totalItems: number,
  products: Products[],
) {
  const lines = products
    .map((product) => {
      const lineTotal = (product.price * product.quantity).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      })

      return `• ${product.name}  ${product.quantity}x  ${lineTotal}`
    })
    .join('\n')

  return [
    'Tally - Resumo do dia',
    dateLabel,
    '',
    lines,
    '',
    '---------------------',
    `Total: ${formattedTotal}`,
    `${totalItems} ${totalItems === 1 ? 'item vendido' : 'itens vendidos'}`,
  ].join('\n')
}

export function Summary({ onBack }: SummaryProps) {
  const products = useProductsStore((state) => state.products)
  const clearProducts = useProductsStore((state) => state.clearProducts)
  const moneyEarned = useMoneyEarnedStore((state) => state.moneyEarned)
  const resetMoneyEarned = useMoneyEarnedStore((state) => state.resetMoneyEarned)
  const [shareFeedback, setShareFeedback] = useState<string | null>(null)

  const { weekday, day, monthName, year } = getDateInfo()
  const dateLabel = `${weekday}, ${day} de ${monthName} de ${year}`

  const totalItems = products.reduce(
    (accumulator, product) => accumulator + product.quantity,
    0,
  )

  const formattedTotal = moneyEarned.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  const handleClose = () => {
    clearProducts()
    resetMoneyEarned()
    onBack()
  }

  const handleShare = async () => {
    const message = buildSummaryMessage(
      dateLabel,
      formattedTotal,
      totalItems,
      products,
    )

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Tally - Resumo do dia',
          text: message,
        })
        setShareFeedback(null)
        return
      }

      await navigator.clipboard.writeText(message)
      setShareFeedback('Resumo copiado para a area de transferencia.')
    } catch {
      setShareFeedback('Nao foi possivel compartilhar o resumo agora.')
    }
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-6">
        <section className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200">
          <div className="bg-emerald-700 px-4 py-6 text-center">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              Tally
            </p>
            <h1 className="text-lg font-bold text-white">Resumo do dia</h1>
            <p className="mt-1 text-sm text-emerald-200">{dateLabel}</p>
          </div>

          <div className="-mt-1 flex justify-between px-2">
            {Array.from({ length: 18 }).map((_, index) => (
              <div key={index} className="h-4 w-4 rounded-full bg-slate-100" />
            ))}
          </div>

          <div className="px-5 pt-2 pb-4">
            {products.length === 0 ? (
              <p className="py-4 text-center text-sm text-slate-400">
                Nenhum produto registrado.
              </p>
            ) : (
              products.map((product, index) => {
                const lineTotal = (product.price * product.quantity).toLocaleString(
                  'pt-BR',
                  {
                    style: 'currency',
                    currency: 'BRL',
                  },
                )

                const unitPrice = product.price.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })

                return (
                  <div key={product.name}>
                    <div className="flex items-center justify-between py-3">
                      <div className="flex-1">
                        <p className="text-base font-semibold text-slate-800">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-400">{unitPrice} cada</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-800">{lineTotal}</p>
                        <p className="text-xs text-slate-400">{product.quantity}x</p>
                      </div>
                    </div>

                    {index < products.length - 1 ? (
                      <div className="border-b border-dashed border-slate-200" />
                    ) : null}
                  </div>
                )
              })
            )}

            <div className="mt-2 border-t-2 border-slate-200 pt-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">
                  {totalItems} {totalItems === 1 ? 'item vendido' : 'itens vendidos'}
                </p>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Total
                  </p>
                  <p className="text-2xl font-bold text-emerald-700">
                    {formattedTotal}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-1 flex justify-between px-2">
            {Array.from({ length: 18 }).map((_, index) => (
              <div key={index} className="h-4 w-4 rounded-full bg-slate-100" />
            ))}
          </div>

          <div className="pb-5 text-center">
            <p className="text-xs tracking-[0.3em] text-slate-300">* * * OBRIGADO * * *</p>
          </div>
        </section>

        <div className="mt-4 grid gap-3">
          <button
            className="rounded-2xl bg-emerald-700 py-4 text-base font-semibold text-white transition hover:bg-emerald-800"
            onClick={handleShare}
            type="button"
          >
            Compartilhar comprovante
          </button>

          <button
            className="rounded-2xl border border-slate-300 py-4 text-base font-semibold text-slate-800 transition hover:bg-white"
            onClick={handleClose}
            type="button"
          >
            Fechar caixa
          </button>

          <button
            className="text-sm text-slate-500 transition hover:text-slate-700"
            onClick={onBack}
            type="button"
          >
            Voltar sem fechar caixa
          </button>

          {shareFeedback ? (
            <p className="text-center text-sm text-slate-500">{shareFeedback}</p>
          ) : null}
        </div>
      </div>
    </main>
  )
}
