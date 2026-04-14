import { describe, expect, test } from "vitest";
import { calculatorErrorCodes, calculatorStatuses } from "./calculator";

describe("calculator types", () => {
  test("利用状態の定数を公開する", () => {
    expect(calculatorStatuses).toEqual(["idle", "success", "error"]);
  });

  test("エラーコード定数を公開する", () => {
    expect(calculatorErrorCodes).toEqual([
      "invalid-token",
      "invalid-variable-input",
      "stack-underflow",
      "unfinished-expression",
    ]);
  });
});
