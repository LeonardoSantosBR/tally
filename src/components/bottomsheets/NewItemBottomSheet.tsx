import { useState } from 'react'
import { useMoneyEarnedStore } from '../../stores/useMoneyEarnedStore'
import { useProductsStore } from '../../stores/useProductsStore'

type Props = {
  visible: boolean
  onClose: () => void
}

export function NewItemBottomSheet({ visible, onClose }: Props) {
  const addProduct = useProductsStore((state) => state.addProduct)
  const addMoney = useMoneyEarnedStore((state) => state.addMoney)

  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('0')
  const [price, setPrice] = useState('')

  const resetForm = () => {
    setName('')
    setQuantity('0')
    setPrice('')
  }

  const handleAdd = () => {
    const qty = Number.parseInt(quantity, 10)
    const unitPrice = Number.parseFloat(price.replace(',', '.'))

    if (!name.trim() || Number.isNaN(qty) || qty < 0 || Number.isNaN(unitPrice) || unitPrice <= 0) return
    
    addProduct({ name: name.trim(), quantity: qty, price: unitPrice })
    addMoney(unitPrice * qty)
    resetForm()
    onClose()
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
    >
      <button
        aria-label="Fechar formulário de novo item"
        className="absolute inset-0 cursor-default"
        onClick={handleClose}
        type="button"
      />

      <div className="relative z-10 w-full max-w-xl rounded-[2rem] border border-white/10 bg-white px-4 pt-5 pb-10 shadow-2xl shadow-black/20">
        <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-slate-300" />

        <h2 className="mb-5 text-xl font-bold text-slate-800">Novo item</h2>

        <label className="mb-4 block">
          <span className="mb-1 block text-sm text-emerald-700">Nome</span>
          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            onChange={(event) => setName(event.target.value)}
            placeholder="Ex: Halls"
            type="text"
            value={name}
          />
        </label>

        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm text-emerald-700">Quantidade</span>
            <input
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
              inputMode="numeric"
              onChange={(event) => setQuantity(event.target.value)}
              placeholder="1"
              type="text"
              value={quantity}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-emerald-700">Preco unitario</span>
            <input
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
              inputMode="decimal"
              onChange={(event) => setPrice(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  handleAdd()
                }
              }}
              placeholder="0,00"
              type="text"
              value={price}
            />
          </label>
        </div>

        <button
          className="w-full rounded-2xl bg-emerald-700 py-4 text-base font-semibold text-white transition hover:bg-emerald-800"
          onClick={handleAdd}
          type="button"
        >
          Adicionar
        </button>
      </div>
    </div>
  )
}
