import { useMoneyEarnedStore } from "../../stores/useMoneyEarnedStore";
import { useProductsStore } from "../../stores/useProductsStore";
import type { closeMarketModalProps, ProductProps } from "../../types";
import { formatCurrency } from "../../utils";

export function CloseMarketModal({
  visible,
  onClose,
  onConfirm,
}: closeMarketModalProps) {
  const moneyEarned = useMoneyEarnedStore((state) => state.moneyEarned);
  const products = useProductsStore((state) => state.products);
  const totalItems = products.reduce(
    (accumulator: number, product: ProductProps) =>
      accumulator + product.quantity,
    0
  );

  const formattedTotal = formatCurrency(moneyEarned);

  const itemsLabel = `${totalItems} ${
    totalItems === 1 ? "item vendido" : "itens vendidos"
  }`;

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
      role="dialog"
      aria-modal="true"
    >
      <button
        aria-label="Fechar modal de fechamento de caixa"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-2xl">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-600">
          ✓
        </div>

        <h2 className="mb-3 text-xl font-bold text-slate-800">
          Fechar o caixa?
        </h2>
        <p className="text-base font-semibold text-emerald-600">
          Total do dia: {formattedTotal}
        </p>
        <p className="mt-1 mb-6 text-sm text-slate-400">{itemsLabel}</p>

        <div className="flex w-full gap-3">
          <button
            className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
            onClick={onClose}
            type="button"
          >
            Voltar
          </button>
          <button
            className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800"
            onClick={onConfirm}
            type="button"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
