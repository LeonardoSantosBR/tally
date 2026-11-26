/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { FaArrowLeft, FaChevronDown } from "react-icons/fa6";
import { getClosure } from "../../services";
import { useClosuresStore } from "../../stores";
import type { ClosureProps, HistoryProps } from "../../types";
import { formatCurrency } from "../../utils";
import { HistoryDayCard } from "./HistoryDayCard";
import { MONTH_OPTIONS, YEAR_OPTIONS } from "../../constants";

export function History({ onBack }: HistoryProps) {
  const closures = useClosuresStore((state) => state.closures);
  const status = useClosuresStore((state) => state.status);
  const error = useClosuresStore((state) => state.error);
  const fetchClosures = useClosuresStore((state) => state.fetchClosures);
  const filter = useClosuresStore((state) => state.filter);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [details, setDetails] = useState<Record<string, ClosureProps>>({});
  const [loadingDetailId, setLoadingDetailId] = useState<string | null>(null);

  useEffect(() => {
    fetchClosures();
  }, []);

  const handleYearChange = (value: string) => {
    fetchClosures(value ? { year: Number(value) } : {});
  };

  const handleMonthChange = (value: string) => {
    fetchClosures({
      year: filter.year,
      month: value ? Number(value) : undefined,
    });
  };

  const handleToggle = async (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }

    setExpandedId(id);
    if (details[id]) return;

    setLoadingDetailId(id);
    try {
      const closure = await getClosure(id);
      setDetails((current) => ({ ...current, [id]: closure }));
    } catch (er) {
      console.log(er);
    } finally {
      setLoadingDetailId(null);
    }
  };

  const total = closures.reduce(
    (accumulator: number, item: ClosureProps) => accumulator + item.total,
    0
  );

  return (
    <main className="h-screen overflow-hidden bg-slate-100 text-slate-900">
      <div className="mx-auto flex h-full w-full max-w-3xl flex-col px-4 py-6">
        <header className="mb-4 flex items-center gap-3 px-1">
          <button
            aria-label="Voltar"
            className="self-start rounded-full p-2 text-slate-500 transition hover:bg-slate-200"
            onClick={onBack}
            type="button"
          >
            <FaArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">Histórico</h1>
            {closures.length > 0 ? (
              <p className="text-sm text-slate-400">
                {closures.length}{" "}
                {closures.length === 1 ? "dia fechado" : "dias fechados"} ·{" "}
                {formatCurrency(total)}
              </p>
            ) : null}
          </div>
        </header>

        <div className="mb-4 flex gap-2 px-1">
          <div className="relative flex-1">
            <select
              aria-label="Filtrar por ano"
              className="w-full appearance-none rounded-2xl border border-slate-300 bg-white py-2.5 pl-4 pr-10 text-sm font-semibold text-slate-700 outline-none transition focus:border-emerald-600"
              onChange={(event) => handleYearChange(event.target.value)}
              value={filter.year ?? ""}
            >
              <option value="">Todos os anos</option>
              {YEAR_OPTIONS.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <FaChevronDown
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={12}
            />
          </div>

          <div className="relative flex-1">
            <select
              aria-label="Filtrar por mes"
              className="peer w-full appearance-none rounded-2xl border border-slate-300 bg-white py-2.5 pl-4 pr-10 text-sm font-semibold text-slate-700 outline-none transition focus:border-emerald-600 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={filter.year === undefined}
              onChange={(event) => handleMonthChange(event.target.value)}
              value={filter.month ?? ""}
            >
              <option value="">Todos os meses</option>
              {MONTH_OPTIONS.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
            <FaChevronDown
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 peer-disabled:opacity-40"
              size={12}
            />
          </div>
        </div>

        <section className="min-h-0 flex-1 overflow-y-auto pr-1">
          {status === "loading" ? (
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="h-20 animate-pulse rounded-3xl bg-white"
                />
              ))}
            </div>
          ) : status === "error" ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center">
              <p className="text-sm text-slate-500">{error}</p>
              <button
                className="rounded-2xl bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
                onClick={() => fetchClosures()}
                type="button"
              >
                Tentar de novo
              </button>
            </div>
          ) : closures.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center text-sm text-slate-400">
              {filter.year
                ? "Nenhum dia fechado nesse periodo."
                : "Nenhum dia fechado ainda."}
            </div>
          ) : (
            <div className="space-y-2">
              {closures.map((closure: ClosureProps) => (
                <HistoryDayCard
                  closure={closure}
                  detail={details[closure.id] ?? null}
                  expanded={expandedId === closure.id}
                  key={closure.id}
                  loadingDetail={loadingDetailId === closure.id}
                  onToggle={() => handleToggle(closure.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
