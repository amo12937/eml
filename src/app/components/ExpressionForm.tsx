import { jaMessages } from "../messages/ja";
import { PresetButtons } from "./PresetButtons";

type ExpressionFormProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ExpressionForm({ value, onChange }: ExpressionFormProps) {
  return (
    <div className="space-y-2">
      <label
        className="text-sm font-semibold tracking-wide text-stone-700"
        htmlFor="expression-input"
      >
        {jaMessages.expressionLabel}
      </label>
      <textarea
        aria-describedby="expression-help"
        className="min-h-28 w-full rounded-2xl border border-amber-200 bg-white/90 px-4 py-3 text-base text-stone-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
        id="expression-input"
        inputMode="text"
        onChange={(event) => onChange(event.target.value)}
        placeholder={jaMessages.expressionPlaceholder}
        spellCheck={false}
        value={value}
      />
      <p className="text-sm text-stone-600" id="expression-help">
        予約語は 1 と e です。変数は e を除く 1 文字英字のみ使えます。
      </p>
      <PresetButtons onSelect={onChange} />
    </div>
  );
}
