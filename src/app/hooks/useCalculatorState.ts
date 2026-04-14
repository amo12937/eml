import { useDeferredValue, useState } from "react";
import { formatComplexNumber } from "../../calculator/complexNumber";
import { evaluateExpression } from "../../calculator/evaluateExpression";
import { evaluatePresetExpression } from "../../calculator/evaluatePresetExpression";
import { parseTokens } from "../../calculator/parseTokens";
import { resolveVariables } from "../../calculator/resolveVariables";
import type { CalculatorViewState } from "../../types/calculator";
import { jaMessages } from "../messages/ja";

/**
 * 計算機画面の入力状態と評価結果を管理します。
 */
export function useCalculatorState() {
  const [expression, setExpression] = useState("");
  const [variableInputs, setVariableInputs] = useState<Record<string, string>>(
    {},
  );
  const deferredExpression = useDeferredValue(expression);
  const parsedTokens = parseTokens(deferredExpression);
  const variableNames = parsedTokens.variableNames;

  let viewState: CalculatorViewState = {
    status: "idle",
    message: jaMessages.idleMessage,
  };

  if (parsedTokens.status === "error") {
    viewState = {
      status: "error",
      error: parsedTokens.error,
    };
  } else if (parsedTokens.status === "success") {
    const resolvedVariables = resolveVariables(variableNames, variableInputs);

    if (resolvedVariables.status === "error") {
      viewState = {
        status: "error",
        error: resolvedVariables.error,
      };
    } else {
      const presetExpression = evaluatePresetExpression(
        deferredExpression,
        resolvedVariables.values,
      );

      if (presetExpression !== null) {
        viewState = {
          status: "success",
          value: presetExpression,
          valueText: formatComplexNumber(presetExpression),
          message: jaMessages.successMessage,
        };
      } else {
        const evaluatedExpression = evaluateExpression(
          parsedTokens.tokens,
          resolvedVariables.values,
        );

        if (evaluatedExpression.status === "error") {
          viewState = {
            status: "error",
            error: evaluatedExpression.error,
          };
        } else {
          viewState = {
            status: "success",
            value: evaluatedExpression.value,
            valueText: formatComplexNumber(evaluatedExpression.value),
            message: jaMessages.successMessage,
          };
        }
      }
    }
  }

  function updateExpression(nextExpression: string) {
    setExpression(nextExpression);
  }

  function updateVariableInput(name: string, value: string) {
    setVariableInputs((currentInputs) => ({
      ...currentInputs,
      [name.toLowerCase()]: value,
    }));
  }

  return {
    expression,
    updateExpression,
    variableInputs,
    updateVariableInput,
    variableNames,
    viewState,
  };
}
