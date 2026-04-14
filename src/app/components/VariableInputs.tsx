import { jaMessages } from "../messages/ja";

type VariableInputsProps = {
  variableNames: string[];
  variableInputs: Record<string, string>;
  onChange: (name: string, value: string) => void;
};

export function VariableInputs({
  variableNames,
  variableInputs,
  onChange,
}: VariableInputsProps) {
  if (variableNames.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="variables-heading"
      className="rounded-[2rem] border border-orange-200 bg-white/70 p-5 shadow-sm"
    >
      <h2
        className="text-sm font-semibold uppercase tracking-[0.25em] text-stone-500"
        id="variables-heading"
      >
        {jaMessages.variablesHeading}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {variableNames.map((name) => {
          const label = jaMessages.variableLabel(name);
          const inputId = `variable-${name}`;

          return (
            <div className="space-y-2" key={name}>
              <label
                className="text-sm font-medium text-stone-700"
                htmlFor={inputId}
              >
                {label}
              </label>
              <input
                className="w-full rounded-2xl border border-orange-200 bg-orange-50/60 px-4 py-3 text-base text-stone-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                id={inputId}
                inputMode="decimal"
                onInput={(event) =>
                  onChange(name, (event.target as HTMLInputElement).value)
                }
                placeholder="1"
                type="text"
                value={variableInputs[name] ?? ""}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
