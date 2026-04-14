import { describe, expect, test } from "vitest";
import type { CalculatorToken } from "../types/calculator";
import { evaluateExpression } from "./evaluateExpression";

function toTokens(symbols: CalculatorToken[]): CalculatorToken[] {
  return symbols;
}

describe("evaluateExpression", () => {
  test("1 1 e を自然対数の底へ評価する", () => {
    const result = evaluateExpression(
      toTokens([
        { kind: "constant", normalizedSymbol: "1", rawSymbol: "1" },
        { kind: "constant", normalizedSymbol: "1", rawSymbol: "1" },
        { kind: "operator", normalizedSymbol: "e", rawSymbol: "e" },
      ]),
      {},
    );

    expect(result).toMatchObject({
      status: "success",
      value: {
        real: Math.E,
        imaginary: 0,
      },
    });
  });

  test("変数を含む式を評価する", () => {
    const result = evaluateExpression(
      toTokens([
        { kind: "variable", normalizedSymbol: "x", rawSymbol: "x" },
        { kind: "constant", normalizedSymbol: "1", rawSymbol: "1" },
        { kind: "operator", normalizedSymbol: "e", rawSymbol: "e" },
      ]),
      { x: 2 },
    );

    expect(result).toMatchObject({
      status: "success",
      value: {
        real: Math.exp(2),
        imaginary: 0,
      },
    });
  });

  test("未解決の変数は 1 として扱う", () => {
    const result = evaluateExpression(
      toTokens([
        { kind: "variable", normalizedSymbol: "x", rawSymbol: "x" },
        { kind: "constant", normalizedSymbol: "1", rawSymbol: "1" },
        { kind: "operator", normalizedSymbol: "e", rawSymbol: "e" },
      ]),
      {},
    );

    expect(result).toMatchObject({
      status: "success",
      value: {
        real: Math.E,
        imaginary: 0,
      },
    });
  });

  test("値が足りないときスタック不足エラーを返す", () => {
    const result = evaluateExpression(
      toTokens([
        { kind: "constant", normalizedSymbol: "1", rawSymbol: "1" },
        { kind: "operator", normalizedSymbol: "e", rawSymbol: "e" },
      ]),
      {},
    );

    expect(result).toMatchObject({
      status: "error",
      error: {
        code: "stack-underflow",
      },
    });
  });

  test("評価後に値が複数残ると未完了エラーを返す", () => {
    const result = evaluateExpression(
      toTokens([
        { kind: "constant", normalizedSymbol: "1", rawSymbol: "1" },
        { kind: "constant", normalizedSymbol: "1", rawSymbol: "1" },
      ]),
      {},
    );

    expect(result).toMatchObject({
      status: "error",
      error: {
        code: "unfinished-expression",
      },
    });
  });
});
