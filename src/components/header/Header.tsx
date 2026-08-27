import { useMoneyEarnedStore } from '../../stores/useMoneyEarnedStore'
import { useProductsStore } from '../../stores/useProductsStore'
import { getDateInfo } from '../../utils'

export function Header() {
  const moneyEarned = useMoneyEarnedStore((state) => state.moneyEarned)
  const productsCount = useProductsStore((state) => state.products.length)

  const { weekday, day, monthName } = getDateInfo()
  const dateLabel = `${weekday}, ${day} de ${monthName}`

  const formattedMoney = moneyEarned.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  const itemsLabel = `${productsCount} ${productsCount === 1 ? 'item' : 'itens'}`

  return (
    <header className="px-5 py-4">
      <p className="text-xl text-slate-400">{dateLabel}</p>
      <h1 className="mt-1 text-3xl font-bold text-emerald-700">{formattedMoney}</h1>
      <p className="mt-1 text-base text-slate-400">{itemsLabel} · dia em aberto</p>
    </header>
  )
}
