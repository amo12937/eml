import { describe, expect, test } from "vitest";
import { getPresetExpressions } from "./emlPresetExpressions";
import { evaluatePresetExpression } from "./evaluatePresetExpression";
import { parseTokens } from "./parseTokens";

function evaluateExpressionFromPreset(
  label: string,
  variableValues: Record<string, number>,
) {
  const preset = getPresetExpressions().find(
    (currentPreset) => currentPreset.label === label,
  );

  if (preset === undefined) {
    throw new Error(`プリセット ${label} が見つかりません。`);
  }

  const parsedExpression = parseTokens(preset.expression);

  if (parsedExpression.status !== "success") {
    throw new Error(`プリセット ${label} の式が不正です。`);
  }

  const evaluatedExpression = evaluatePresetExpression(
    preset.expression,
    variableValues,
  );

  if (evaluatedExpression === null) {
    throw new Error(`プリセット ${label} の評価に失敗しました。`);
  }

  return evaluatedExpression;
}

describe("emlPresetExpressions", () => {
  test("exp(x) のプリセット式を返す", () => {
    const preset = getPresetExpressions()[0];

    expect(preset).toEqual({ label: "exp(x)", expression: "x 1 e" });
  });

  test("ln(x) プリセットは自然対数を計算できる", () => {
    const result = evaluateExpressionFromPreset("ln(x)", { x: 2 });

    expect(result.real).toBeCloseTo(Math.log(2));
  });

  test("x - y プリセットは減算を計算できる", () => {
    const result = evaluateExpressionFromPreset("x - y", { x: 5, y: 3 });

    expect(result.real).toBeCloseTo(2);
  });

  test("e プリセットは自然対数の底を計算できる", () => {
    const result = evaluateExpressionFromPreset("e", {});

    expect(result.real).toBeCloseTo(Math.E);
  });

  test("π プリセットは円周率を計算できる", () => {
    const result = evaluateExpressionFromPreset("π", {});

    expect(result.real).toBeCloseTo(Math.PI);
  });

  test("sqrt(x) プリセットは平方根を計算できる", () => {
    const result = evaluateExpressionFromPreset("sqrt(x)", { x: 9 });

    expect(result.real).toBeCloseTo(3);
  });

  test("sin(x) プリセットは正弦を計算できる", () => {
    const result = evaluateExpressionFromPreset("sin(x)", { x: 1 });

    expect(result.real).toBeCloseTo(Math.sin(1));
  });
});
