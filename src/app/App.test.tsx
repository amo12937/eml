import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { App } from "./App";

describe("App", () => {
  test("有効な式を入力すると結果を表示する", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("式"), {
      target: { value: "1 1 e" },
    });

    expect(screen.getByText(String(Math.E))).toBeInTheDocument();
  });

  test("変数を含む式を入力すると変数欄を表示する", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("式"), {
      target: { value: "x 1 e" },
    });

    expect(screen.getByLabelText("変数 x")).toBeInTheDocument();
  });

  test("無効な式を入力すると説明付きエラーを表示する", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("式"), {
      target: { value: "1 xx e" },
    });

    expect(
      screen.getByText(/無効なトークン「xx」があります。/),
    ).toBeInTheDocument();
  });

  test("エラー表示は支援技術向けのライブリージョンを持つ", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("式"), {
      target: { value: "e" },
    });

    expect(
      screen.getByText(/値が足りません。/).closest("section"),
    ).toHaveAttribute("aria-live", "assertive");
  });

  test("π ボタンを押すと論文準拠の式が入力され結果を表示する", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "π" }));

    expect(screen.getByText(String(Math.PI))).toBeInTheDocument();
  });
});
