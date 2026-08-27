
import { getDateInfo } from './utils'

function App() {
  const { weekday, day, monthName, year } = getDateInfo()

  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-16 text-neutral-50">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur">
        <span className="text-sm uppercase tracking-[0.3em] text-emerald-300">
          Tally Web
        </span>
        <h1 className="text-4xl font-semibold text-balance">
          Base de `types` e `utils` portada do React Native
        </h1>
        <p className="text-base leading-7 text-neutral-300">
          Estrutura inicial pronta em `src/types` e `src/utils` para seguirmos
          com a migração para web.
        </p>
        <p className="text-sm text-neutral-400">
          Hoje: {weekday}, {day} de {monthName} de {year}
        </p>
      </div>
    </main>
  )
}

export default App
