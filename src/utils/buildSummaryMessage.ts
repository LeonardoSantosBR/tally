
import type { Products } from '../types'

export function buildSummaryMessage(
    dateLabel: string,
    formattedTotal: string,
    totalItems: number,
    products: Products[],
) {
    const lines = products
        .map((product) => {
            const lineTotal = (product.price * product.quantity).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
            })

            return `• ${product.name}  ${product.quantity}x  ${lineTotal}`
        })
        .join('\n')

    return [
        'Tally - Resumo do dia',
        dateLabel,
        '',
        lines,
        '',
        '---------------------',
        `Total: ${formattedTotal}`,
        `${totalItems} ${totalItems === 1 ? 'item vendido' : 'itens vendidos'}`,
    ].join('\n')
}