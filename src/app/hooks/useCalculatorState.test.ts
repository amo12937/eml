import { act, renderHook } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useCalculatorState } from "./useCalculatorState";

describe("useCalculatorState", () => {
  test("初期状態では待機メッセージを返す", () => {
    const { result } = renderHook(() => useCalculatorState());

    expect(result.current.viewState).toMatchObject({ status: "idle" });
  });

  test("有効な固定式を成功状態へ変換する", () => {
    const { result } = renderHook(() => useCalculatorState());

    act(() => {
      result.current.updateExpression("1 1 e");
    });

    expect(result.current.viewState).toMatchObject({
      status: "success",
      value: {
        real: Math.E,
        imaginary: 0,
      },
      valueText: String(Math.E),
    });
  });

  test("変数を含む式から変数一覧を導出する", () => {
    const { result } = renderHook(() => useCalculatorState());

    act(() => {
      result.current.updateExpression("x y e");
    });

    expect(result.current.variableNames).toEqual(["x", "y"]);
  });

  test("変数入力更新で結果を再評価する", () => {
    const { result } = renderHook(() => useCalculatorState());

    act(() => {
      result.current.updateExpression("x 1 e");
      result.current.updateVariableInput("x", "2");
    });

    expect(result.current.viewState).toMatchObject({
      status: "success",
      value: {
        real: Math.exp(2),
        imaginary: 0,
      },
      valueText: String(Math.exp(2)),
    });
  });

  test("無効な変数入力でエラー状態へ変わる", () => {
    const { result } = renderHook(() => useCalculatorState());

    act(() => {
      result.current.updateExpression("x 1 e");
      result.current.updateVariableInput("x", "abc");
    });

    expect(result.current.viewState).toMatchObject({
      status: "error",
      error: {
        code: "invalid-variable-input",
      },
    });
  });
});
