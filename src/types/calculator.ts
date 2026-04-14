import type { ComplexNumber } from "../calculator/complexNumber";

export const calculatorStatuses = ["idle", "success", "error"] as const;

export const calculatorErrorCodes = [
  "invalid-token",
  "invalid-variable-input",
  "stack-underflow",
  "unfinished-expression",
] as const;

export type TokenKind = "constant" | "operator" | "variable";

export type CalculatorToken = {
  kind: TokenKind;
  normalizedSymbol: string;
  rawSymbol: string;
};

export type ParseErrorCode = (typeof calculatorErrorCodes)[0];

export type ResolveErrorCode = (typeof calculatorErrorCodes)[1];

export type EvaluateErrorCode =
  | (typeof calculatorErrorCodes)[2]
  | (typeof calculatorErrorCodes)[3];

export type CalculatorErrorCode =
  | ParseErrorCode
  | ResolveErrorCode
  | EvaluateErrorCode;

export type CalculatorError = {
  code: CalculatorErrorCode;
  message: string;
  target?: string;
};

export type ParseTokensResult =
  | {
      status: "idle";
      tokens: [];
      variableNames: [];
    }
  | {
      status: "success";
      tokens: CalculatorToken[];
      variableNames: string[];
    }
  | {
      status: "error";
      error: CalculatorError;
      tokens: CalculatorToken[];
      variableNames: string[];
    };

export type ResolveVariablesResult =
  | {
      status: "success";
      values: Record<string, number>;
    }
  | {
      status: "error";
      error: CalculatorError;
    };

export type EvaluateExpressionResult =
  | {
      status: "success";
      value: ComplexNumber;
    }
  | {
      status: "error";
      error: CalculatorError;
    };

export type CalculatorViewState =
  | {
      status: "idle";
      message: string;
    }
  | {
      status: "success";
      value: ComplexNumber;
      valueText: string;
      message: string;
    }
  | {
      status: "error";
      error: CalculatorError;
    };
