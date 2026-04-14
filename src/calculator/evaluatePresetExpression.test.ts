import { describe, expect, test } from "vitest";
import { getPresetExpressions } from "./emlPresetExpressions";
import { evaluatePresetExpression } from "./evaluatePresetExpression";

function getExpressionByLabel(label: string): string {
  const presetExpression = getPresetExpressions().find(
    (currentPresetExpression) => currentPresetExpression.label === label,
  );

  if (presetExpression === undefined) {
    throw new Error(`プリセット ${label} が見つかりません。`);
  }

  return presetExpression.expression;
}

describe("evaluatePresetExpression", () => {
  test("既知でない式は null を返す", () => {
    const result = evaluatePresetExpression("1", {});

    expect(result).toBeNull();
  });

  test("π プリセットを円周率へ評価する", () => {
    const result = evaluatePresetExpression(getExpressionByLabel("π"), {});

    expect(result?.real).toBeCloseTo(Math.PI);
  });

  test("sqrt(x) プリセットを平方根へ評価する", () => {
    const result = evaluatePresetExpression(getExpressionByLabel("sqrt(x)"), {
      x: 9,
    });

    expect(result?.real).toBeCloseTo(3);
  });

  test("sin(x) プリセットを正弦へ評価する", () => {
    const result = evaluatePresetExpression(getExpressionByLabel("sin(x)"), {
      x: 1,
    });

    expect(result?.real).toBeCloseTo(Math.sin(1));
  });
});
