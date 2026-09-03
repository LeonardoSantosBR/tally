import { useState } from 'react'
import {
  CloseMarketModal,
  Header,
  History,
  ProductCard,
  AddProductModal,
  ResponsiblesModal
} from './components'
import { useClosuresStore, useMoneyEarnedStore, useProductsStore } from './stores'
import { Summary } from './summary'

type CloseStep = 'idle' | 'confirm' | 'responsibles'

function App() {
  const products = useProductsStore((state) => state.products)
  const clearProducts = useProductsStore((state) => state.clearProducts)
  const resetMoneyEarned = useMoneyEarnedStore((state) => state.resetMoneyEarned)
  const saveClosure = useClosuresStore((state) => state.saveClosure)
  const clearError = useClosuresStore((state) => state.clearError)
  const [sheetVisible, setSheetVisible] = useState(false)
  const [closeStep, setCloseStep] = useState<CloseStep>('idle')
  const [responsibles, setResponsibles] = useState<string | null>(null)
  const [showHistory, setShowHistory] = useState(false)

  const noProducts = products.length === 0

  const handleBackToConfirm = () => {
    clearError()
    setCloseStep('confirm')
  }

  const handleConfirmResponsibles = async (names: string) => {
    const created = await saveClosure({ responsibles: names, products })

    // Falhou: o modal segue aberto mostrando o erro do store.
    if (!created) return

    setResponsibles(names)
    setCloseStep('idle')
  }

  // O fechamento ja foi gravado quando o Summary aparece, entao qualquer saida
  // dele limpa o dia — voltar com os produtos na tela gravaria tudo de novo.
  const handleLeaveSummary = () => {
    clearProducts()
    resetMoneyEarned()
    setResponsibles(null)
  }

  if (showHistory) return <History onBack={() => setShowHistory(false)} />

  if (responsibles !== null) {
    return <Summary onBack={handleLeaveSummary} responsibles={responsibles} />
  }

  return (
    <main className="h-screen overflow-hidden bg-slate-100 text-slate-900">
      <div className="mx-auto flex h-full w-full max-w-3xl flex-col px-4 py-6">
        <Header onOpenHistory={() => setShowHistory(true)} />

        <button
          className="mb-4 rounded-2xl bg-emerald-700 py-4 text-base font-semibold text-white transition hover:bg-emerald-800"
          onClick={() => setSheetVisible(true)}
          type="button"
        >
          + Novo item
        </button>

        <AddProductModal
          onClose={() => setSheetVisible(false)}
          visible={sheetVisible}
        />

        <section className="min-h-0 flex-1 overflow-hidden">
          {products.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center text-sm text-slate-400">
              Adicione seu primeiro item para começar a contar as vendas.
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
          className={`mt-4 rounded-2xl border border-slate-300 bg-black py-4 text-base font-semibold text-white transition ${noProducts ? 'cursor-not-allowed opacity-40' : 'hover:bg-slate-900'
            }`}
          disabled={noProducts}
          onClick={() => setCloseStep('confirm')}
          type="button"
        >
          Fechar dia
        </button>

        <CloseMarketModal
          onClose={() => setCloseStep('idle')}
          onConfirm={() => setCloseStep('responsibles')}
          visible={closeStep === 'confirm'}
        />

        {closeStep === 'responsibles' ? (
          <ResponsiblesModal
            onBack={handleBackToConfirm}
            onConfirm={handleConfirmResponsibles}
          />
        ) : null}
      </div>
    </main>
  )
}

export default App
