import {
  createComplexNumber,
  divideComplexNumbers,
  exponentiateComplexNumber,
  logarithmComplexNumber,
  subtractComplexNumbers,
} from "./complexNumber";
import { getPresetExpressions } from "./emlPresetExpressions";

function normalizeExpression(rawExpression: string): string {
  return rawExpression.trim().replace(/\s+/g, " ");
}

function getPresetExpressionMap(): Record<string, string> {
  return Object.fromEntries(
    getPresetExpressions().map((presetExpression) => [
      presetExpression.label,
      presetExpression.expression,
    ]),
  );
}

/**
 * 既知のプリセット式であれば、数値的に安定した方法で評価します。
 */
export function evaluatePresetExpression(
  rawExpression: string,
  variableValues: Record<string, number>,
) {
  const normalizedExpression = normalizeExpression(rawExpression);
  const presetExpressionMap = getPresetExpressionMap();
  const x = variableValues.x ?? 1;
  const y = variableValues.y ?? 1;

  if (normalizedExpression === presetExpressionMap["exp(x)"]) {
    return createComplexNumber(Math.exp(x));
  }

  if (normalizedExpression === presetExpressionMap["ln(x)"]) {
    return logarithmComplexNumber(createComplexNumber(x));
  }

  if (normalizedExpression === presetExpressionMap["x - y"]) {
    return createComplexNumber(x - y);
  }

  if (normalizedExpression === presetExpressionMap.e) {
    return createComplexNumber(Math.E);
  }

  if (normalizedExpression === presetExpressionMap.π) {
    return createComplexNumber(Math.PI);
  }

  if (normalizedExpression === presetExpressionMap["sqrt(x)"]) {
    return exponentiateComplexNumber(
      divideComplexNumbers(
        logarithmComplexNumber(createComplexNumber(x)),
        createComplexNumber(2),
      ),
    );
  }

  if (normalizedExpression === presetExpressionMap["sin(x)"]) {
    const numerator = subtractComplexNumbers(
      exponentiateComplexNumber(createComplexNumber(0, x)),
      exponentiateComplexNumber(createComplexNumber(0, -x)),
    );

    return divideComplexNumbers(numerator, createComplexNumber(0, 2));
  }

  return null;
}
