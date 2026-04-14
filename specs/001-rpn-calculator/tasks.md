# Tasks: 逆ポーランド記法計算機

**Input**: Design documents from `/specs/001-rpn-calculator/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: テストは必須です。すべての条件分岐に対するユニットテストを含め、
AAA、1 テスト 1 アサーション、外部依存のモック、カバレッジ 100% を満たす
タスクを必ず作成してください。

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` 配下でプロダクトコードと `*.test.ts` を同一ディレクトリに配置
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- パスは plan.md の構成に合わせて調整し、テストは対象コードの近傍へ配置する

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create frontend project baseline files in package.json, tsconfig.json, vite.config.ts, index.html
- [ ] T002 Create application entry files in src/main.tsx, src/app/App.tsx, src/styles/index.css
- [ ] T003 [P] Configure Biome and TypeScript settings in biome.json and tsconfig.json
- [ ] T004 Configure Tailwind CSS integration in package.json and src/styles/index.css
- [ ] T005 Configure Vitest and React Testing Library in vite.config.ts and src/test/setup.ts
- [ ] T006 Configure husky pre-commit checks in .husky/pre-commit and package.json

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T007 Create shared calculator type definitions in src/types/calculator.ts
- [ ] T008 [P] Define reserved token constants and parsing helpers in src/constants/tokens.ts
- [ ] T009 [P] Create Japanese UI message catalog in src/app/messages/ja.ts
- [ ] T010 [P] Create calculator state hook skeleton in src/app/hooks/useCalculatorState.ts
- [ ] T011 Create shared accessibility and layout shell in src/app/App.tsx and src/styles/index.css
- [ ] T012 Create coverage and test scripts for 100% enforcement in package.json

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - 式を評価する (Priority: P1) 🎯 MVP

**Goal**: 利用者が固定トークンだけの逆ポーランド記法を入力し、最終結果を確認できるようにする

**Independent Test**: 式入力欄へ `1 1 e` を入力し、自然対数の底に相当する値が表示されればよい

### Tests for User Story 1 ⚠️

> **NOTE: 先にテストを書き、失敗を確認してから実装する**

- [ ] T013 [P] [US1] Add token parsing tests for constants and operators in src/calculator/parseTokens.test.ts
- [ ] T014 [P] [US1] Add stack evaluation tests for valid fixed-token expressions in src/calculator/evaluateExpression.test.ts
- [ ] T015 [P] [US1] Add result panel success rendering tests in src/app/components/ResultPanel.test.ts
- [ ] T016 [P] [US1] Add calculator state success flow tests in src/app/hooks/useCalculatorState.test.ts

### Implementation for User Story 1

- [ ] T017 [P] [US1] Implement token parsing for `1` and `e`/`E` in src/calculator/parseTokens.ts
- [ ] T018 [P] [US1] Implement stack evaluation for constant and operator tokens in src/calculator/evaluateExpression.ts
- [ ] T019 [US1] Implement success-state orchestration for fixed-token expressions in src/app/hooks/useCalculatorState.ts
- [ ] T020 [P] [US1] Implement expression input form in src/app/components/ExpressionForm.tsx
- [ ] T021 [P] [US1] Implement result display component in src/app/components/ResultPanel.tsx
- [ ] T022 [US1] Wire expression form, result panel, and app shell in src/app/App.tsx

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - 変数値を入力する (Priority: P2)

**Goal**: 利用者が式中の変数を入力し、未入力時既定値 1 を含めて結果を変更できるようにする

**Independent Test**: `x 1 e` を入力すると変数欄が表示され、未入力時と入力時で結果が変わればよい

### Tests for User Story 2 ⚠️

- [ ] T023 [P] [US2] Add variable extraction and normalization tests in src/calculator/parseTokens.test.ts
- [ ] T024 [P] [US2] Add variable resolution tests for default and explicit values in src/calculator/resolveVariables.test.ts
- [ ] T025 [P] [US2] Add variable input rendering and update tests in src/app/components/VariableInputs.test.ts
- [ ] T026 [P] [US2] Add calculator state variable re-evaluation tests in src/app/hooks/useCalculatorState.test.ts

### Implementation for User Story 2

- [ ] T027 [P] [US2] Implement variable token parsing and deduplication in src/calculator/parseTokens.ts
- [ ] T028 [P] [US2] Implement variable value resolution with default value 1 in src/calculator/resolveVariables.ts
- [ ] T029 [US2] Extend stack evaluation to consume resolved variable values in src/calculator/evaluateExpression.ts
- [ ] T030 [P] [US2] Implement variable input component in src/app/components/VariableInputs.tsx
- [ ] T031 [US2] Extend calculator state hook to derive variables and trigger re-evaluation in src/app/hooks/useCalculatorState.ts
- [ ] T032 [US2] Integrate variable inputs into the application shell in src/app/App.tsx

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - 入力ミスを把握する (Priority: P3)

**Goal**: 利用者が無効トークン、スタック不足、未完了式、無効な変数入力の理由を把握できるようにする

**Independent Test**: 無効入力時に結果の代わりに説明付きエラーメッセージが表示されればよい

### Tests for User Story 3 ⚠️

- [ ] T033 [P] [US3] Add invalid token and unfinished expression tests in src/calculator/parseTokens.test.ts and src/calculator/evaluateExpression.test.ts
- [ ] T034 [P] [US3] Add invalid variable input tests in src/calculator/resolveVariables.test.ts
- [ ] T035 [P] [US3] Add error-state rendering tests in src/app/components/ResultPanel.test.ts
- [ ] T036 [P] [US3] Add accessibility announcement tests for error feedback in src/app/App.test.ts

### Implementation for User Story 3

- [ ] T037 [P] [US3] Implement invalid token detection and normalized error mapping in src/calculator/parseTokens.ts
- [ ] T038 [P] [US3] Implement stack-underflow and unfinished-expression errors in src/calculator/evaluateExpression.ts
- [ ] T039 [P] [US3] Implement invalid variable input handling in src/calculator/resolveVariables.ts
- [ ] T040 [US3] Extend calculator state hook to return user-facing error states in src/app/hooks/useCalculatorState.ts
- [ ] T041 [P] [US3] Extend result panel to render Japanese error feedback and live-region output in src/app/components/ResultPanel.tsx
- [ ] T042 [US3] Finalize accessible labels and state switching in src/app/App.tsx and src/app/components/ExpressionForm.tsx

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T043 [P] Update feature quickstart verification steps in specs/001-rpn-calculator/quickstart.md
- [ ] T044 Run code cleanup and responsibility refactors in src/app/App.tsx and src/app/hooks/useCalculatorState.ts
- [ ] T045 Optimize render behavior and state updates in src/app/hooks/useCalculatorState.ts and src/app/components/VariableInputs.tsx
- [ ] T046 [P] Add any missing branch-coverage tests to reach 100% in src/**/*.test.ts
- [ ] T047 Verify husky pre-commit and biome commands in .husky/pre-commit and package.json
- [ ] T048 Run quickstart.md validation and record any corrections in specs/001-rpn-calculator/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel if staffed, but MVP は P1 完了時点で成立する
  - 推奨順序は P1 → P2 → P3
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Builds on parser/state shell but should remain independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Extends parser/evaluator/state error paths and should remain independently testable

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Domain logic before UI wiring
- Shared constants and messages before per-screen duplication
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- T003, T004, T005 can run in parallel after T001-T002
- T008, T009, T010 can run in parallel in Phase 2
- US1 test tasks T013-T016 can run in parallel
- US1 implementation tasks T017, T018, T020, T021 can run in parallel before integration tasks
- US2 test tasks T023-T026 can run in parallel
- US2 implementation tasks T027, T028, T030 can run in parallel before state integration
- US3 test tasks T033-T036 can run in parallel
- US3 implementation tasks T037-T039, T041 can run in parallel before final integration

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Add token parsing tests for constants and operators in src/calculator/parseTokens.test.ts"
Task: "Add stack evaluation tests for valid fixed-token expressions in src/calculator/evaluateExpression.test.ts"
Task: "Add result panel success rendering tests in src/app/components/ResultPanel.test.ts"

# Launch independent implementation tasks for User Story 1 together:
Task: "Implement token parsing for `1` and `e`/`E` in src/calculator/parseTokens.ts"
Task: "Implement stack evaluation for constant and operator tokens in src/calculator/evaluateExpression.ts"
Task: "Implement expression input form in src/app/components/ExpressionForm.tsx"
Task: "Implement result display component in src/app/components/ResultPanel.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: `1 1 e` が期待値を返すことを確認する
5. Demo/review if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → MVP 完成
3. Add User Story 2 → Test independently → 変数入力対応を追加
4. Add User Story 3 → Test independently → エラー説明を追加
5. Finish with polish tasks and quality gate verification

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Merge after each story reaches independent test completion

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- テスト名、コメント、コミットメッセージは日本語で記述する
- すべての対象コードは同一ディレクトリ配置の `*.test.ts` で検証する
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
