import { FaTrash } from "react-icons/fa";
import type { deleteProductModalProps } from "../../types";

export function DeleteProductModal({
  visible,
  productName,
  onClose,
  onConfirm,
}: deleteProductModalProps) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
      role="dialog"
      aria-modal="true"
    >
      <button
        aria-label="Fechar modal de remocao"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center rounded-3xl bg-white p-6 text-center shadow-2xl">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl text-red-500">
          <FaTrash />
        </div>

        <h2 className="mb-1 text-lg font-bold text-slate-800">
          Remover produto?
        </h2>
        <p className="mb-6 text-sm text-slate-400">
          {productName} sera removido da lista.
        </p>

        <div className="flex w-full gap-3">
          <button
            className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
            onClick={onClose}
            type="button"
          >
            Cancelar
          </button>
          <button
            className="flex-1 rounded-2xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600"
            onClick={onConfirm}
            type="button"
          >
            Remover
          </button>
        </div>
      </div>
    </div>
  );
}
