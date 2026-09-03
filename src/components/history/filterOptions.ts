const FIRST_YEAR = 2026 // ano do primeiro fechamento registrado
const currentYear = new Date().getFullYear()

/** Do ano atual ate o primeiro ano com dados, decrescente. */
export const YEAR_OPTIONS = Array.from(
  { length: currentYear - FIRST_YEAR + 1 },
  (_, index) => currentYear - index,
)

export const MONTH_OPTIONS = Array.from({ length: 12 }, (_, index) => {
  const raw = new Date(2000, index, 1).toLocaleString('pt-BR', { month: 'long' })

  return {
    value: index + 1,
    label: raw.charAt(0).toUpperCase() + raw.slice(1),
  }
})
