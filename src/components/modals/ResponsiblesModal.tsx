import { useState } from "react";
import { useClosuresStore } from "../../stores";
import type { responsiblesModalProps } from "../../types";

export function ResponsiblesModal({
  onBack,
  onConfirm,
}: responsiblesModalProps) {
  const saving = useClosuresStore((state) => state.saving);
  const error = useClosuresStore((state) => state.error);
  const [value, setValue] = useState("");

  const trimmed = value.trim();
  const canSubmit = trimmed.length >= 2 && !saving;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!canSubmit) return;
    onConfirm(trimmed);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
      role="dialog"
      aria-modal="true"
    >
      <button
        aria-label="Voltar"
        className="absolute inset-0 cursor-default"
        onClick={saving ? undefined : onBack}
        type="button"
      />

      <form
        className="relative z-10 flex w-full max-w-md flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
        onSubmit={handleSubmit}
      >
        <h2 className="mb-1 text-xl font-bold text-slate-800">
          Quem foi responsável pelo dia?
        </h2>
        <p className="mb-4 text-sm text-slate-400">
          Fica registrado junto com o fechamento.
        </p>

        <input
          autoFocus
          className="rounded-2xl border border-slate-300 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-600"
          disabled={saving}
          enterKeyHint="done"
          maxLength={120}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Ex: marcelo e ana"
          value={value}
        />

        {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}

        <div className="mt-6 flex w-full gap-3">
          <button
            className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50 disabled:opacity-40"
            disabled={saving}
            onClick={onBack}
            type="button"
          >
            Voltar
          </button>
          <button
            className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!canSubmit}
            type="submit"
          >
            {saving ? "Salvando..." : "Confirmar"}
          </button>
        </div>
      </form>
    </div>
  );
}
