import { getPresetExpressions } from "../../calculator/emlPresetExpressions";
import { jaMessages } from "../messages/ja";

type PresetButtonsProps = {
  onSelect: (expression: string) => void;
};

/**
 * 論文準拠の代表的な EML 式を入力するボタン群です。
 */
export function PresetButtons({ onSelect }: PresetButtonsProps) {
  const presetExpressions = getPresetExpressions();

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold tracking-wide text-stone-700">
        {jaMessages.presetHeading}
      </p>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {presetExpressions.map((presetExpression) => (
          <button
            className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-left text-sm font-medium text-stone-800 transition hover:border-amber-400 hover:bg-amber-100 focus:outline-none focus:ring-4 focus:ring-amber-100"
            key={presetExpression.label}
            onClick={() => onSelect(presetExpression.expression)}
            type="button"
          >
            {presetExpression.label}
          </button>
        ))}
      </div>
    </div>
  );
}
