import { jaMessages } from "../app/messages/ja";
import type {
  CalculatorToken,
  EvaluateExpressionResult,
} from "../types/calculator";

/**
 * 逆ポーランド記法のトークン列を評価します。
 */
export function evaluateExpression(
  tokens: CalculatorToken[],
  variableValues: Record<string, number>,
): EvaluateExpressionResult {
  const stack: number[] = [];

  for (const token of tokens) {
    if (token.kind === "constant") {
      stack.push(1);
      continue;
    }

    if (token.kind === "variable") {
      stack.push(variableValues[token.normalizedSymbol] ?? 1);
      continue;
    }

    if (stack.length < 2) {
      return {
        status: "error",
        error: {
          code: "stack-underflow",
          message: jaMessages.stackUnderflow,
        },
      };
    }

    const y = stack.pop() as number;
    const x = stack.pop() as number;

    stack.push(Math.exp(x) - Math.log(y));
  }

  if (stack.length !== 1) {
    return {
      status: "error",
      error: {
        code: "unfinished-expression",
        message: jaMessages.unfinishedExpression,
      },
    };
  }

  return {
    status: "success",
    value: stack[0],
  };
}
