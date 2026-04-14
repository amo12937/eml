import { useDeferredValue, useState } from "react";
import { evaluateExpression } from "../../calculator/evaluateExpression";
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
          message: jaMessages.successMessage,
        };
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
