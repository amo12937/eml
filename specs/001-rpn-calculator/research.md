# Research: 逆ポーランド記法計算機

## Decision 1: 単一フロントエンド Web アプリとして構成する

- Decision: ブラウザ内だけで完結する単一の React アプリとして構成する。
- Rationale: 入出力がすべて単一画面で完結し、永続化やサーバー通信を必要としないため、
  バックエンド分離は複雑性だけを増やす。
- Alternatives considered:
  - フロントエンドと API を分離する: 現要件では通信経路が増えるだけで利益がない。
  - CLI と Web UI を併設する: 体験が分散し、初版の価値提供に不要。

## Decision 2: 評価ロジックを純粋関数群として UI から分離する

- Decision: トークン解析、変数解決、スタック評価を純粋関数へ分解する。
- Rationale: 条件分岐ごとのユニットテストを明確に書け、100% カバレッジ達成と
  不具合切り分けが容易になる。
- Alternatives considered:
  - すべてを 1 つの Hook に閉じ込める: UI と計算規則が結合し、分岐網羅が難しくなる。
  - すべてをコンポーネント内で直接計算する: 再利用性と可読性が落ちる。

## Decision 3: 変数入力欄は式から動的に導出する

- Decision: 式入力のたびにトークン列を解析し、出現した変数集合から入力欄を一意に生成する。
- Rationale: 同一変数の重複表示を防ぎ、未入力時既定値 1 の扱いも一貫しやすい。
- Alternatives considered:
  - 固定数の入力欄を常時表示する: 利用者に不要な入力欄を見せ、誤解を生む。
  - 式確定ボタン押下時のみ変数欄を更新する: 即時フィードバックが弱くなる。

## Decision 4: 無効入力は結果と分離した説明メッセージとして扱う

- Decision: 成功結果とエラーを排他的な表示状態として管理し、無効トークン、スタック不足、
  評価後の余剰スタックを個別に説明する。
- Rationale: 計算結果の信頼性を保ち、利用者が修正箇所を即座に把握できる。
- Alternatives considered:
  - すべての失敗を単一の「式が不正です」にまとめる: 修正しにくい。
  - 例外をそのまま画面表示する: 日本語 UI と利用者体験に合わない。

## Decision 5: テスト基盤は Vitest + React Testing Library を採用する

- Decision: ドメインロジックは Vitest、UI は React Testing Library で検証する。
- Rationale: TypeScript/React の単一フロントエンド構成と相性が良く、ロジックと UI の
  両方を同じランナーで統一できる。
- Alternatives considered:
  - Jest を採用する: 可能だが、初期構成の軽さと近年の Vite 系統との親和性で劣る。
  - E2E のみで担保する: 憲章の分岐網羅と 100% カバレッジ要件を満たしにくい。

## Decision 6: 品質ゲートは husky と biome で pre-commit に集約する

- Decision: `biome check` の自動修正、テスト、カバレッジ確認を `pre-commit` へ集約する。
- Rationale: 憲章で必須化された品質ゲートをローカルで確実に通し、違反状態のコミットを防ぐ。
- Alternatives considered:
  - 手動実行のみ: 実行漏れが起きやすい。
  - CI のみでチェックする: フィードバックが遅く、手戻りが増える。
