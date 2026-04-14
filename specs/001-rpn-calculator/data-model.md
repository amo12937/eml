# Data Model: 逆ポーランド記法計算機

## 1. 式入力

- 説明: 利用者が空白区切りで入力する元の文字列。
- 主要フィールド:
  - `rawExpression`: 元の入力文字列
  - `normalizedExpression`: 前後空白の整理後文字列
- 検証ルール:
  - 空文字または空白のみは有効な結果を出さず、入力待ちまたはエラー状態へ遷移する。
  - トークン区切りは空白とする。

## 2. トークン

- 説明: 解析後の最小評価単位。
- 主要フィールド:
  - `kind`: `constant` | `operator` | `variable`
  - `symbol`: 元の 1 文字トークン
  - `normalizedSymbol`: 大文字小文字正規化後の値
- 検証ルール:
  - `1` は `constant`
  - `e` / `E` は `operator`
  - `e` を除く英字 1 文字は `variable`
  - 上記以外は無効トークンとして扱う

## 3. 変数定義

- 説明: 式に含まれる変数名と現在値の対応。
- 主要フィールド:
  - `name`: 正規化済み変数名
  - `displayLabel`: 画面表示用ラベル
  - `inputText`: 利用者が入力した文字列
  - `resolvedValue`: 評価に使う数値
- 検証ルール:
  - 同じ変数名は 1 件に集約する
  - 未入力時の `resolvedValue` は 1
  - 数値として解釈できない入力はエラー状態を発生させる

## 4. 評価スタック項目

- 説明: 評価中スタックへ積まれる数値。
- 主要フィールド:
  - `value`: 数値
  - `source`: `constant` | `variable` | `operator-result`
- 検証ルール:
  - `operator` 処理時には 2 項目以上必要
  - 演算後は 1 項目を積み戻す

## 5. 評価状態

- 説明: 画面に表示する成功または失敗の状態。
- 主要フィールド:
  - `status`: `idle` | `success` | `error`
  - `resultValue`: 成功時の最終数値
  - `errorCode`: `invalid-token` | `invalid-variable-input` | `stack-underflow` | `unfinished-expression`
  - `message`: 利用者向け日本語メッセージ
- 状態遷移:
  - `idle` -> `success`: 有効式が単一値へ評価された
  - `idle` -> `error`: 入力解析または評価で失敗した
  - `success` -> `error`: 式または変数入力更新で無効状態になった
  - `error` -> `success`: 修正により有効式になった

## 関係

- 1 つの `式入力` は 0 個以上の `トークン` を持つ。
- `トークン` のうち `variable` は 1 つの `変数定義` に関連する。
- `評価状態` は 1 つの `式入力` と、その時点の `変数定義` 集合から導出される。
