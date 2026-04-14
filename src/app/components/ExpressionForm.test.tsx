import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { ExpressionForm } from "./ExpressionForm";

describe("ExpressionForm", () => {
  test("入力変更を親へ通知する", () => {
    const handleChange = vi.fn();

    render(<ExpressionForm onChange={handleChange} value="" />);
    fireEvent.change(screen.getByLabelText("式"), {
      target: { value: "1 1 e" },
    });

    expect(handleChange).toHaveBeenCalledWith("1 1 e");
  });
});
