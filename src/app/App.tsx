import { ExpressionForm } from "./components/ExpressionForm";
import { ResultPanel } from "./components/ResultPanel";
import { VariableInputs } from "./components/VariableInputs";
import { useCalculatorState } from "./hooks/useCalculatorState";
import { jaMessages } from "./messages/ja";

export function App() {
  const {
    expression,
    updateExpression,
    variableInputs,
    updateVariableInput,
    variableNames,
    viewState,
  } = useCalculatorState();

  return (
    <main className="min-h-screen px-4 py-10 text-stone-900 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.3fr_0.9fr]">
        <section className="rounded-[2.5rem] border border-amber-200 bg-white/75 p-6 shadow-[0_20px_80px_rgba(191,105,0,0.08)] backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-700">
            eml
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-900">
            {jaMessages.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-700">
            {jaMessages.description}
          </p>
          <div className="mt-8">
            <ExpressionForm onChange={updateExpression} value={expression} />
          </div>
        </section>

        <div className="grid gap-6">
          <ResultPanel viewState={viewState} />
          <VariableInputs
            onChange={updateVariableInput}
            variableInputs={variableInputs}
            variableNames={variableNames}
          />
        </div>
      </div>
    </main>
  );
}
