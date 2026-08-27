import { useState } from 'react'
import { useMoneyEarnedStore } from '../../stores/useMoneyEarnedStore'
import { useProductsStore } from '../../stores/useProductsStore'
import type { Products } from '../../types'
import {
  AddManyQuantityModal,
  DeleteProductModal,
  EditProductModal,
} from '../modals'
import { FaTrash, FaPen, FaMinusCircle } from "react-icons/fa";
import { FaCirclePlus } from "react-icons/fa6";

type Props = {
  product: Products
}

export function ProductCard({ product }: Props) {
  const updateProduct = useProductsStore((state) => state.updateProduct)
  const removeProduct = useProductsStore((state) => state.removeProduct)
  const addMoney = useMoneyEarnedStore((state) => state.addMoney)

  const [bulkVisible, setBulkVisible] = useState(false)
  const [bulkQty, setBulkQty] = useState('')
  const [editVisible, setEditVisible] = useState(false)
  const [deleteVisible, setDeleteVisible] = useState(false)

  const total = product.price * product.quantity

  const formattedPrice = product.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  const formattedTotal = total.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  const handleIncrement = () => {
    updateProduct(product.name, { quantity: product.quantity + 1 })
    addMoney(product.price)
  }

  const handleDecrement = () => {
    if (product.quantity <= 0) {
      return
    }

    updateProduct(product.name, { quantity: product.quantity - 1 })
    addMoney(-product.price)
  }

  const handleRemove = () => {
    addMoney(-(product.price * product.quantity))
    removeProduct(product.name)
  }

  const handleBulkAdd = () => {
    const qty = Number.parseInt(bulkQty, 10)

    if (!Number.isNaN(qty) && qty > 0) {
      updateProduct(product.name, { quantity: product.quantity + qty })
      addMoney(product.price * qty)
    }

    setBulkQty('')
    setBulkVisible(false)
  }

  const handleEditSave = (newName: string, newQty: number, newPrice: number) => {
    const oldTotal = product.price * product.quantity
    const newTotal = newPrice * newQty

    addMoney(newTotal - oldTotal)
    updateProduct(product.name, {
      name: newName,
      quantity: newQty,
      price: newPrice,
    })
  }

  const canDecrement = product.quantity > 0

  return (
    <>
      <article className="mb-2 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            aria-label={`Remover ${product.name}`}
            className="text-lg text-red-700 transition hover:text-red-800"
            onClick={() => setDeleteVisible(true)}
            type="button"
          >
            <FaTrash />
          </button>
          <button
            aria-label={`Editar ${product.name}`}
            className="text-sm text-slate-500 transition hover:text-slate-700"
            onClick={() => setEditVisible(true)}
            type="button"
          >
            <FaPen />
          </button>

          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-slate-800">{product.name}</h3>
            <p className="text-sm text-slate-400">{formattedPrice} cada</p>
          </div>
        </div>

        <div className="ml-4 flex items-end gap-1 text-right">
          <div>
            <p className="text-base font-semibold text-slate-800">{formattedTotal}</p>
            <div className="mt-1 flex items-center justify-end gap-3">
              <button
                aria-label={`Diminuir quantidade de ${product.name}`}
                className="text-xl text-red-500 transition enabled:hover:text-red-600 disabled:text-slate-300"
                disabled={!canDecrement}
                onClick={handleDecrement}
                type="button"
              >
                <FaMinusCircle />
              </button>
              <span className="min-w-4 text-center text-base text-slate-800">{product.quantity}</span>
              <button
                aria-label={`Aumentar quantidade de ${product.name}`}
                className="text-xl text-emerald-600 transition hover:text-emerald-700"
                onClick={handleIncrement}
                type="button"
              >
                <FaCirclePlus />
              </button>
              <button
                aria-label={`Adicionar varias unidades de ${product.name}`}
                className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                onClick={() => setBulkVisible(true)}
                type="button"
              >
                +vários 
              </button>
            </div>
          </div>
        </div>
      </article>

      {editVisible ? (
        <EditProductModal
          onClose={() => setEditVisible(false)}
          onSave={handleEditSave}
          product={product}
          visible={editVisible}
        />
      ) : null}

      <DeleteProductModal
        onClose={() => setDeleteVisible(false)}
        onConfirm={() => {
          handleRemove()
          setDeleteVisible(false)
        }}
        productName={product.name}
        visible={deleteVisible}
      />

      <AddManyQuantityModal
        bulkQty={bulkQty}
        bulkVisible={bulkVisible}
        handleBulkAdd={handleBulkAdd}
        productName={product.name}
        setBulkQty={setBulkQty}
        setBulkVisible={setBulkVisible}
      />
    </>
  )
}
