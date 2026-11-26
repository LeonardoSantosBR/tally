/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import type { editProductModalProps } from "../../types";

export function EditProductModal({
  visible,
  onClose,
  product,
  onSave,
}: editProductModalProps) {
  const [name, setName] = useState(product.name);
  const [quantity, setQuantity] = useState(String(product.quantity));
  const [price, setPrice] = useState(String(product.price).replace(".", ","));

  useEffect(() => {
    if (visible) {
      setName(product.name);
      setQuantity(String(product.quantity));
      setPrice(String(product.price).replace(".", ","));
    }
  }, [product, visible]);

  const handleSave = () => {
    const qty = Number.parseInt(quantity, 10);
    const unitPrice = Number.parseFloat(price.replace(",", "."));

    if (
      !name.trim() ||
      Number.isNaN(qty) ||
      qty < 0 ||
      Number.isNaN(unitPrice) ||
      unitPrice <= 0
    )
      return;

    onSave(name.trim(), qty, unitPrice);
    onClose();
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
      role="dialog"
      aria-modal="true"
    >
      <button
        aria-label="Fechar modal de edicao"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl">
        <h2 className="mb-4 text-base font-bold text-slate-800">
          Editar Produto
        </h2>

        <label className="mb-3 block">
          <span className="mb-1 block text-sm text-emerald-700">Nome</span>
          <input
            className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            onChange={(event) => setName(event.target.value)}
            placeholder="Nome do produto"
            type="text"
            value={name}
          />
        </label>

        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm text-emerald-700">
              Quantidade
            </span>
            <input
              className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
              inputMode="numeric"
              onChange={(event) => setQuantity(event.target.value)}
              placeholder="0"
              type="text"
              value={quantity}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-emerald-700">
              Preço unitário
            </span>
            <input
              className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
              inputMode="decimal"
              onChange={(event) => setPrice(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSave();
                }
              }}
              placeholder="0,00"
              type="text"
              value={price}
            />
          </label>
        </div>

        <div className="flex gap-3">
          <button
            className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
            onClick={onClose}
            type="button"
          >
            Cancelar
          </button>
          <button
            className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800"
            onClick={handleSave}
            type="button"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}
