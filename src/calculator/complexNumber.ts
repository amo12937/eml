export type ComplexNumber = {
  real: number;
  imaginary: number;
};

const zeroThreshold = 1e-10;

/**
 * 実数から複素数を生成します。
 */
export function createComplexNumber(
  real: number,
  imaginary = 0,
): ComplexNumber {
  return {
    real,
    imaginary,
  };
}

/**
 * 複素数同士を減算します。
 */
export function subtractComplexNumbers(
  left: ComplexNumber,
  right: ComplexNumber,
): ComplexNumber {
  return createComplexNumber(
    left.real - right.real,
    left.imaginary - right.imaginary,
  );
}

/**
 * 複素数同士を加算します。
 */
export function addComplexNumbers(
  left: ComplexNumber,
  right: ComplexNumber,
): ComplexNumber {
  return createComplexNumber(
    left.real + right.real,
    left.imaginary + right.imaginary,
  );
}

/**
 * 複素数同士を乗算します。
 */
export function multiplyComplexNumbers(
  left: ComplexNumber,
  right: ComplexNumber,
): ComplexNumber {
  return createComplexNumber(
    left.real * right.real - left.imaginary * right.imaginary,
    left.real * right.imaginary + left.imaginary * right.real,
  );
}

/**
 * 複素数同士を除算します。
 */
export function divideComplexNumbers(
  left: ComplexNumber,
  right: ComplexNumber,
): ComplexNumber {
  const denominator = right.real ** 2 + right.imaginary ** 2;

  return createComplexNumber(
    (left.real * right.real + left.imaginary * right.imaginary) / denominator,
    (left.imaginary * right.real - left.real * right.imaginary) / denominator,
  );
}

/**
 * 複素指数関数を計算します。
 */
export function exponentiateComplexNumber(value: ComplexNumber): ComplexNumber {
  const scale = Math.exp(value.real);

  return createComplexNumber(
    scale * Math.cos(value.imaginary),
    scale * Math.sin(value.imaginary),
  );
}

/**
 * 複素対数の主値を計算します。
 */
export function logarithmComplexNumber(value: ComplexNumber): ComplexNumber {
  const magnitude = Math.hypot(value.real, value.imaginary);

  if (magnitude === 0) {
    return createComplexNumber(Number.NEGATIVE_INFINITY, 0);
  }

  return createComplexNumber(
    Math.log(magnitude),
    Math.atan2(value.imaginary, value.real),
  );
}

function normalizeSignedZero(value: number): number {
  return Object.is(value, -0) || Math.abs(value) < zeroThreshold ? 0 : value;
}

/**
 * 表示用に複素数を整形します。
 */
export function formatComplexNumber(value: ComplexNumber): string {
  const normalizedReal = normalizeSignedZero(value.real);
  const normalizedImaginary = normalizeSignedZero(value.imaginary);

  if (normalizedImaginary === 0) {
    return String(normalizedReal);
  }

  if (normalizedReal === 0) {
    return `${normalizedImaginary}i`;
  }

  const absoluteImaginary = Math.abs(normalizedImaginary);
  const sign = normalizedImaginary < 0 ? "-" : "+";

  return `${normalizedReal} ${sign} ${absoluteImaginary}i`;
}
