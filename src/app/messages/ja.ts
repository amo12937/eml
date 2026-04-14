export const jaMessages = {
  title: "EML計算機",
  description:
    "予約語 1 と e、そして 1 文字変数を空白区切りで入力すると結果を評価します。",
  expressionLabel: "式",
  expressionPlaceholder: "例: 1 1 e または x 1 e",
  presetHeading: "プリセット",
  variablesHeading: "変数の値",
  resultHeading: "計算結果",
  idleMessage: "式を入力すると結果をここに表示します。",
  successMessage: "式を評価しました。",
  variableLabel: (name: string) => `変数 ${name}`,
  invalidToken: (token: string) =>
    `無効なトークン「${token}」があります。1、e、または e を除く 1 文字英字のみ入力できます。`,
  invalidVariableInput: (name: string) =>
    `変数 ${name} には数値を入力してください。未入力の場合は 1 として扱われます。`,
  stackUnderflow:
    "e を評価するための値が足りません。式の前半に 2 つ以上の値を積んでください。",
  unfinishedExpression:
    "式の評価後にスタックへ値が複数残りました。演算子の数を見直してください。",
} as const;
