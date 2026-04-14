import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ResultPanel } from "./ResultPanel";

describe("ResultPanel", () => {
  test("待機状態の文言を表示する", () => {
    render(
      <ResultPanel
        viewState={{
          status: "idle",
          message: "式を入力すると結果をここに表示します。",
        }}
      />,
    );

    expect(screen.getByText("待機中")).toBeInTheDocument();
  });

  test("成功状態では数値を表示する", () => {
    render(
      <ResultPanel
        viewState={{
          status: "success",
          value: {
            real: Math.E,
            imaginary: 0,
          },
          valueText: String(Math.E),
          message: "式を評価しました。",
        }}
      />,
    );

    expect(screen.getByText(String(Math.E))).toBeInTheDocument();
  });

  test("エラー状態ではエラー文言を表示する", () => {
    render(
      <ResultPanel
        viewState={{
          status: "error",
          error: {
            code: "stack-underflow",
            message: "e を評価するための値が足りません。",
          },
        }}
      />,
    );

    expect(screen.getByText("エラー")).toBeInTheDocument();
  });
});
