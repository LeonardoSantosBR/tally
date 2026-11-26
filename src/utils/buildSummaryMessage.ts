import type { ProductProps } from "../types";
import { formatBrl } from "./formatCurrency";

export function buildSummaryMessage(
  dateLabel: string,
  formattedTotal: string,
  totalItems: number,
  products: ProductProps[],
  responsibles?: string
) {
  const lines = products
    .map((product) => {
      const lineTotal = formatBrl(product.price * product.quantity);

      return `• ${product.name}  ${product.quantity}x  ${lineTotal}`;
    })
    .join("\n");

  return [
    "Tally - Resumo do dia",
    dateLabel,
    ...(responsibles ? [`Responsavel: ${responsibles}`] : []),
    "",
    lines,
    "",
    "---------------------",
    `Total: ${formattedTotal}`,
    `${totalItems} ${totalItems === 1 ? "item vendido" : "itens vendidos"}`,
  ].join("\n");
}
