import type { CalculatorViewState } from "../../types/calculator";
import { jaMessages } from "../messages/ja";

type ResultPanelProps = {
  viewState: CalculatorViewState;
};

export function ResultPanel({ viewState }: ResultPanelProps) {
  const isSuccess = viewState.status === "success";
  const isError = viewState.status === "error";

  return (
    <section
      aria-live={isError ? "assertive" : "polite"}
      className={`rounded-[2rem] border p-5 shadow-sm transition ${
        isError
          ? "border-rose-200 bg-rose-50 text-rose-900"
          : "border-emerald-200 bg-white/80 text-stone-900"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-stone-500">
          {jaMessages.resultHeading}
        </h2>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isError
              ? "bg-rose-100 text-rose-700"
              : isSuccess
                ? "bg-emerald-100 text-emerald-700"
                : "bg-stone-100 text-stone-600"
          }`}
        >
          {isError ? "エラー" : isSuccess ? "成功" : "待機中"}
        </span>
      </div>
      {viewState.status === "success" ? (
        <p className="mt-4 text-3xl font-semibold tabular-nums">
          {viewState.valueText}
        </p>
      ) : null}
      <p className="mt-3 text-sm leading-6">
        {viewState.status === "error"
          ? viewState.error.message
          : viewState.message}
      </p>
    </section>
  );
}
