type Props = {
  bulkVisible: boolean
  setBulkVisible: React.Dispatch<React.SetStateAction<boolean>>
  productName: string
  bulkQty: string
  setBulkQty: React.Dispatch<React.SetStateAction<string>>
  handleBulkAdd: () => void
}

export function AddManyProductsModal({
  bulkVisible,
  setBulkVisible,
  productName,
  bulkQty,
  setBulkQty,
  handleBulkAdd,
}: Props) {

  if (!bulkVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6" role="dialog" aria-modal="true">
      <button
        aria-label="Fechar modal de adicao em massa"
        className="absolute inset-0 cursor-default"
        onClick={() => setBulkVisible(false)}
        type="button"
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl">
        <h2 className="mb-1 text-base font-bold text-slate-800">Adicionar em massa</h2>
        <p className="mb-3 text-sm text-slate-400">Quantas unidades de {productName}?</p>

        <input
          autoFocus
          className="mb-4 w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
          inputMode="numeric"
          onChange={(event) => setBulkQty(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              handleBulkAdd()
            }
          }}
          placeholder="Ex: 20"
          type="text"
          value={bulkQty}
        />

        <div className="flex gap-3">
          <button
            className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
            onClick={() => {
              setBulkQty('')
              setBulkVisible(false)
            }}
            type="button"
          >
            Cancelar
          </button>
          <button
            className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800"
            onClick={handleBulkAdd}
            type="button"
          >
            Adicionar
          </button>
        </div>
      </div>
    </div>
  )
}
