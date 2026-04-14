import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { PresetButtons } from "./PresetButtons";

describe("PresetButtons", () => {
  test("exp(x) ボタンを押すと論文準拠の式を通知する", () => {
    const handleSelect = vi.fn();

    render(<PresetButtons onSelect={handleSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "exp(x)" }));

    expect(handleSelect).toHaveBeenCalledWith("x 1 e");
  });
});
