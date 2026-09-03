/**
 * Formata uma data 'YYYY-MM-DD' vinda da API.
 * O split evita `new Date('2026-09-03')`, que e lido como UTC e cai no dia
 * anterior em fusos negativos como o nosso.
 */
export function formatDateLabel(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  const monthName = date.toLocaleString('pt-BR', { month: 'long' })
  const weekdayRaw = date.toLocaleString('pt-BR', { weekday: 'long' })
  const weekday = weekdayRaw.charAt(0).toUpperCase() + weekdayRaw.slice(1)

  return `${weekday}, ${String(day).padStart(2, '0')} de ${monthName} de ${year}`
}
