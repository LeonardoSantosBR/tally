import { useState } from 'react'

import {
  CloseMarketModal,
  Header,
  NewItemBottomSheet,
  ProductCard,
} from './components'
import { useProductsStore } from './stores'
import { Summary } from './summary'

function App() {
  const products = useProductsStore((state) => state.products)
  const [sheetVisible, setSheetVisible] = useState(false)
  const [closeDayVisible, setCloseDayVisible] = useState(false)
  const [showSummary, setShowSummary] = useState(false)

  const noProducts = products.length === 0

  const handleCloseDay = () => {
    setCloseDayVisible(false)
    setShowSummary(true)
  }

  if (showSummary) {
    return <Summary onBack={() => setShowSummary(false)} />
  }

  return (
    <main className="h-screen overflow-hidden bg-slate-100 text-slate-900">
      <div className="mx-auto flex h-full w-full max-w-3xl flex-col px-4 py-6">
        <Header />

        <button
          className="mb-4 rounded-2xl bg-emerald-700 py-4 text-base font-semibold text-white transition hover:bg-emerald-800"
          onClick={() => setSheetVisible(true)}
          type="button"
        >
          + Novo item
        </button>

        <NewItemBottomSheet
          onClose={() => setSheetVisible(false)}
          visible={sheetVisible}
        />

        <section className="min-h-0 flex-1 overflow-hidden">
          {products.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center text-sm text-slate-400">
              Adicione seu primeiro item para comecar o fechamento do dia.
            </div>
          ) : (
            <div className="h-full space-y-2 overflow-y-auto pr-1">
              {products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          )}
        </section>

        <button
          className={`mt-4 rounded-2xl border border-slate-300 bg-black py-4 text-base font-semibold text-white transition ${
            noProducts ? 'cursor-not-allowed opacity-40' : 'hover:bg-slate-900'
          }`}
          disabled={noProducts}
          onClick={() => setCloseDayVisible(true)}
          type="button"
        >
          Fechar dia
        </button>

        <CloseMarketModal
          onClose={() => setCloseDayVisible(false)}
          onConfirm={handleCloseDay}
          visible={closeDayVisible}
        />
      </div>
    </main>
  )
}

export default App
