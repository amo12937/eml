import { jaMessages } from "../app/messages/ja";
import { defaultVariableValue } from "../constants/tokens";
import type { ResolveVariablesResult } from "../types/calculator";

/**
 * 変数入力文字列を評価用の数値へ解決します。
 */
export function resolveVariables(
  variableNames: string[],
  variableInputs: Record<string, string>,
): ResolveVariablesResult {
  const values: Record<string, number> = {};

  for (const variableName of variableNames) {
    const currentValue = variableInputs[variableName]?.trim() ?? "";

    if (currentValue === "") {
      values[variableName] = defaultVariableValue;
      continue;
    }

    const parsedValue = Number(currentValue);

    if (!Number.isFinite(parsedValue)) {
      return {
        status: "error",
        error: {
          code: "invalid-variable-input",
          message: jaMessages.invalidVariableInput(variableName),
          target: variableName,
        },
      };
    }

    values[variableName] = parsedValue;
  }

  return {
    status: "success",
    values,
  };
}
