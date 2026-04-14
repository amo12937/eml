import { describe, expect, test } from "vitest";
import { resolveVariables } from "./resolveVariables";

describe("resolveVariables", () => {
  test("未入力の変数を 1 として解決する", () => {
    const result = resolveVariables(["x"], {});

    expect(result).toEqual({
      status: "success",
      values: { x: 1 },
    });
  });

  test("数値文字列を数値へ解決する", () => {
    const result = resolveVariables(["x"], { x: "2.5" });

    expect(result).toEqual({
      status: "success",
      values: { x: 2.5 },
    });
  });

  test("前後空白付きの値も数値へ解決する", () => {
    const result = resolveVariables(["x"], { x: " 3 " });

    expect(result).toEqual({
      status: "success",
      values: { x: 3 },
    });
  });

  test("数値化できない入力はエラーを返す", () => {
    const result = resolveVariables(["x"], { x: "abc" });

    expect(result).toMatchObject({
      status: "error",
      error: {
        code: "invalid-variable-input",
        target: "x",
      },
    });
  });
});
