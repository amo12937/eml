import { describe, expect, test } from "vitest";
import { parseTokens } from "./parseTokens";

describe("parseTokens", () => {
  test("空文字のとき待機状態を返す", () => {
    const result = parseTokens("   ");

    expect(result.status).toBe("idle");
  });

  test("1 と e を正しくトークン化する", () => {
    const result = parseTokens("1 1 e");

    expect(result).toMatchObject({
      status: "success",
      variableNames: [],
      tokens: [
        { kind: "constant", normalizedSymbol: "1" },
        { kind: "constant", normalizedSymbol: "1" },
        { kind: "operator", normalizedSymbol: "e" },
      ],
    });
  });

  test("変数を小文字へ正規化して重複排除する", () => {
    const result = parseTokens("X x y");

    expect(result).toMatchObject({
      status: "success",
      variableNames: ["x", "y"],
    });
  });

  test("e を除く 1 文字英字を変数として扱う", () => {
    const result = parseTokens("a Z");

    expect(result).toMatchObject({
      status: "success",
      variableNames: ["a", "z"],
    });
  });

  test("無効なトークンがあるとエラーを返す", () => {
    const result = parseTokens("1 xx e");

    expect(result).toMatchObject({
      status: "error",
      error: {
        code: "invalid-token",
        target: "xx",
      },
    });
  });
});
