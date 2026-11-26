import { VscHistory } from "react-icons/vsc";
import { useMoneyEarnedStore } from "../../stores/useMoneyEarnedStore";
import { useProductsStore } from "../../stores/useProductsStore";
import { formatCurrency, getDateInfo } from "../../utils";
import type { HeaderProps } from "../../types";

export function Header({ onOpenHistory }: HeaderProps) {
  const moneyEarned = useMoneyEarnedStore((state) => state.moneyEarned);
  const productsCount = useProductsStore((state) => state.products.length);
  const { weekday, day, monthName } = getDateInfo();
  const dateLabel = `${weekday}, ${day} de ${monthName}`;

  const formattedMoney = formatCurrency(moneyEarned);

  const itemsLabel = `${productsCount} ${
    productsCount === 1 ? "item" : "itens"
  }`;

  return (
    <header className="flex items-start justify-between px-5 py-4">
      <div>
        <p className="text-xl text-slate-400">{dateLabel}</p>
        <h1 className="mt-1 text-3xl font-bold text-emerald-700">
          {formattedMoney}
        </h1>
        <p className="mt-1 text-base text-slate-400">
          {itemsLabel} · dia em aberto
        </p>
      </div>

      <button
        aria-label="Ver historico de vendas"
        className="rounded-full p-3 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
        onClick={onOpenHistory}
        title="Historico"
        type="button"
      >
        <VscHistory size={24} />
      </button>
    </header>
  );
}
