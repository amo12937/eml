type EmlLeaf = "1" | "x" | "y";

type EmlNode =
  | EmlLeaf
  | {
      kind: "eml";
      left: EmlNode;
      right: EmlNode;
    };

export type PresetExpression = {
  label: string;
  expression: string;
};

const oneNode: EmlLeaf = "1";

function eml(left: EmlNode, right: EmlNode): EmlNode {
  return {
    kind: "eml",
    left,
    right,
  };
}

function emlExp(value: EmlNode): EmlNode {
  return eml(value, oneNode);
}

function emlLog(value: EmlNode): EmlNode {
  return eml(oneNode, emlExp(eml(oneNode, value)));
}

function emlZero(): EmlNode {
  return emlLog(oneNode);
}

function emlSubtract(left: EmlNode, right: EmlNode): EmlNode {
  return eml(emlLog(left), emlExp(right));
}

function emlNegate(value: EmlNode): EmlNode {
  return emlSubtract(emlZero(), value);
}

function emlAdd(left: EmlNode, right: EmlNode): EmlNode {
  return emlSubtract(left, emlNegate(right));
}

function emlInverse(value: EmlNode): EmlNode {
  return emlExp(emlNegate(emlLog(value)));
}

function emlMultiply(left: EmlNode, right: EmlNode): EmlNode {
  return emlExp(emlAdd(emlLog(left), emlLog(right)));
}

function emlDivide(left: EmlNode, right: EmlNode): EmlNode {
  return emlMultiply(left, emlInverse(right));
}

function emlPower(left: EmlNode, right: EmlNode): EmlNode {
  return emlExp(emlMultiply(right, emlLog(left)));
}

function emlInteger(value: number): EmlNode {
  if (value === 1) {
    return oneNode;
  }

  return emlAdd(oneNode, oneNode);
}

function emlRational(numerator: number, denominator: number): EmlNode {
  return emlMultiply(
    emlInteger(numerator),
    emlInverse(emlInteger(denominator)),
  );
}

function emlConstantE(): EmlNode {
  return emlExp(oneNode);
}

function emlConstantI(): EmlNode {
  return emlNegate(
    emlExp(emlDivide(emlLog(emlNegate(oneNode)), emlInteger(2))),
  );
}

function emlConstantPi(): EmlNode {
  return emlMultiply(emlConstantI(), emlLog(emlNegate(oneNode)));
}

function emlSine(value: EmlNode): EmlNode {
  const imaginaryUnit = emlConstantI();
  const numerator = emlSubtract(
    emlExp(emlMultiply(imaginaryUnit, value)),
    emlExp(emlNegate(emlMultiply(imaginaryUnit, value))),
  );
  const denominator = emlMultiply(emlInteger(2), imaginaryUnit);

  return emlDivide(numerator, denominator);
}

function toReversePolishNotation(node: EmlNode): string[] {
  if (typeof node === "string") {
    return [node];
  }

  return [
    ...toReversePolishNotation(node.left),
    ...toReversePolishNotation(node.right),
    "e",
  ];
}

function serialize(node: EmlNode): string {
  return toReversePolishNotation(node).join(" ");
}

/**
 * 論文に従ったプリセット式一覧を返します。
 */
export function getPresetExpressions(): PresetExpression[] {
  return [
    {
      label: "exp(x)",
      expression: serialize(emlExp("x")),
    },
    {
      label: "ln(x)",
      expression: serialize(emlLog("x")),
    },
    {
      label: "x - y",
      expression: serialize(emlSubtract("x", "y")),
    },
    {
      label: "e",
      expression: serialize(emlConstantE()),
    },
    {
      label: "π",
      expression: serialize(emlConstantPi()),
    },
    {
      label: "sqrt(x)",
      expression: serialize(emlPower("x", emlRational(1, 2))),
    },
    {
      label: "sin(x)",
      expression: serialize(emlSine("x")),
    },
  ];
}
