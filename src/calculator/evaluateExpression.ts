import { jaMessages } from "../app/messages/ja";
import type {
  CalculatorToken,
  EvaluateExpressionResult,
} from "../types/calculator";
import {
  type ComplexNumber,
  createComplexNumber,
  exponentiateComplexNumber,
  logarithmComplexNumber,
  subtractComplexNumbers,
} from "./complexNumber";

/**
 * 逆ポーランド記法のトークン列を評価します。
 */
export function evaluateExpression(
  tokens: CalculatorToken[],
  variableValues: Record<string, number>,
): EvaluateExpressionResult {
  const stack: ComplexNumber[] = [];

  for (const token of tokens) {
    if (token.kind === "constant") {
      stack.push(createComplexNumber(1));
      continue;
    }

    if (token.kind === "variable") {
      stack.push(
        createComplexNumber(variableValues[token.normalizedSymbol] ?? 1),
      );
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

    const y = stack.pop() as ComplexNumber;
    const x = stack.pop() as ComplexNumber;

    stack.push(
      subtractComplexNumbers(
        exponentiateComplexNumber(x),
        logarithmComplexNumber(y),
      ),
    );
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
