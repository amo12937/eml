import { describe, expect, test } from "vitest";
import {
  addComplexNumbers,
  createComplexNumber,
  divideComplexNumbers,
  exponentiateComplexNumber,
  formatComplexNumber,
  logarithmComplexNumber,
  multiplyComplexNumbers,
  subtractComplexNumbers,
} from "./complexNumber";

describe("complexNumber", () => {
  test("複素数を加算できる", () => {
    const result = addComplexNumbers(
      createComplexNumber(2, 3),
      createComplexNumber(4, -5),
    );

    expect(result).toEqual({ real: 6, imaginary: -2 });
  });

  test("複素数を減算できる", () => {
    const result = subtractComplexNumbers(
      createComplexNumber(2, 3),
      createComplexNumber(4, -5),
    );

    expect(result).toEqual({ real: -2, imaginary: 8 });
  });

  test("複素数を乗算できる", () => {
    const result = multiplyComplexNumbers(
      createComplexNumber(2, 3),
      createComplexNumber(4, -5),
    );

    expect(result).toEqual({ real: 23, imaginary: 2 });
  });

  test("複素数を除算できる", () => {
    const result = divideComplexNumbers(
      createComplexNumber(7, 5),
      createComplexNumber(2, -1),
    );

    expect(result).toEqual({ real: 1.8, imaginary: 3.4 });
  });

  test("複素指数関数を計算できる", () => {
    const result = exponentiateComplexNumber(createComplexNumber(0, Math.PI));

    expect(result.real).toBeCloseTo(-1);
  });

  test("複素対数の主値を計算できる", () => {
    const result = logarithmComplexNumber(createComplexNumber(-1, 0));

    expect(result.imaginary).toBeCloseTo(Math.PI);
  });

  test("ゼロの複素対数は負の無限大を返す", () => {
    const result = logarithmComplexNumber(createComplexNumber(0, 0));

    expect(result.real).toBe(Number.NEGATIVE_INFINITY);
  });

  test("虚部がほぼゼロなら実数として整形する", () => {
    const result = formatComplexNumber(createComplexNumber(Math.PI, 1e-12));

    expect(result).toBe(String(Math.PI));
  });

  test("実部がほぼゼロなら虚数として整形する", () => {
    const result = formatComplexNumber(createComplexNumber(1e-12, 2));

    expect(result).toBe("2i");
  });

  test("実部と虚部の両方がある複素数を整形する", () => {
    const result = formatComplexNumber(createComplexNumber(3, -4));

    expect(result).toBe("3 - 4i");
  });

  test("正の虚部を含む複素数を整形する", () => {
    const result = formatComplexNumber(createComplexNumber(3, 4));

    expect(result).toBe("3 + 4i");
  });
});
