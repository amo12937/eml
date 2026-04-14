import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { VariableInputs } from "./VariableInputs";

describe("VariableInputs", () => {
  test("変数がないとき何も描画しない", () => {
    const { container } = render(
      <VariableInputs
        onChange={vi.fn()}
        variableInputs={{}}
        variableNames={[]}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  test("変数ごとの入力欄を描画する", () => {
    const { getByLabelText } = render(
      <VariableInputs
        onChange={vi.fn()}
        variableInputs={{ x: "2" }}
        variableNames={["x"]}
      />,
    );

    expect(getByLabelText("変数 x")).toHaveValue("2");
  });

  test("変数入力欄に既定値 1 の placeholder を表示する", () => {
    const { getByPlaceholderText } = render(
      <VariableInputs
        onChange={vi.fn()}
        variableInputs={{ x: "" }}
        variableNames={["x"]}
      />,
    );

    expect(getByPlaceholderText("1")).toBeInTheDocument();
  });

  test("入力変更を変数名付きで親へ通知する", () => {
    const handleChange = vi.fn();

    const { getByDisplayValue } = render(
      <VariableInputs
        onChange={handleChange}
        variableInputs={{ x: "" }}
        variableNames={["x"]}
      />,
    );
    fireEvent.input(getByDisplayValue(""), {
      target: { value: "4" },
    });

    expect(handleChange).toHaveBeenCalledWith("x", "4");
  });
});
