import { jaMessages } from "../app/messages/ja";
import { isVariableToken, operatorToken } from "../constants/tokens";
import type { CalculatorToken, ParseTokensResult } from "../types/calculator";

/**
 * 式文字列をトークン列へ変換し、変数一覧を抽出します。
 */
export function parseTokens(rawExpression: string): ParseTokensResult {
  const normalizedExpression = rawExpression.trim();

  if (normalizedExpression === "") {
    return {
      status: "idle",
      tokens: [],
      variableNames: [],
    };
  }

  const rawTokens = normalizedExpression.split(/\s+/);
  const tokens: CalculatorToken[] = [];
  const variableNames = new Set<string>();

  for (const rawToken of rawTokens) {
    if (rawToken === "1") {
      tokens.push({
        kind: "constant",
        normalizedSymbol: "1",
        rawSymbol: rawToken,
      });
      continue;
    }

    const normalizedSymbol = rawToken.toLowerCase();

    if (normalizedSymbol === operatorToken && rawToken.length === 1) {
      tokens.push({
        kind: "operator",
        normalizedSymbol,
        rawSymbol: rawToken,
      });
      continue;
    }

    if (isVariableToken(rawToken)) {
      variableNames.add(normalizedSymbol);
      tokens.push({
        kind: "variable",
        normalizedSymbol,
        rawSymbol: rawToken,
      });
      continue;
    }

    return {
      status: "error",
      error: {
        code: "invalid-token",
        message: jaMessages.invalidToken(rawToken),
        target: rawToken,
      },
      tokens,
      variableNames: [...variableNames],
    };
  }

  return {
    status: "success",
    tokens,
    variableNames: [...variableNames],
  };
}
