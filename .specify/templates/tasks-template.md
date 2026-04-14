---

description: "Task list template for feature implementation"
---

# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`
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

<!-- 
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.
  
  The /speckit.tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/
  
  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Tested independently
  - Delivered as an MVP increment
  
  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project structure per implementation plan
- [ ] T002 Initialize [language] project with [framework] dependencies
- [ ] T003 [P] Configure `biome` and formatting tools
- [ ] T004 Configure `husky` pre-commit to run `biome check` with auto-fix, tests, and coverage 100%

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [ ] T005 Define internationalized UI text management strategy and shared constants
- [ ] T006 [P] Establish shared accessibility patterns and feedback components
- [ ] T007 [P] Create pure domain logic modules and UI boundary interfaces
- [ ] T008 Configure error handling and user-visible failure messaging
- [ ] T009 Setup performance measurement approach for load time, rendering, and memory

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - [Title] (Priority: P1) 🎯 MVP

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Tests for User Story 1 ⚠️

> **NOTE: 先にテストを書き、失敗を確認してから実装する**

- [ ] T010 [P] [US1] [path/to/file].test.ts に分岐網羅ユニットテストを追加する
- [ ] T011 [P] [US1] UI フィードバックとアクセシビリティ要件のテストを追加する

### Implementation for User Story 1

- [ ] T012 [P] [US1] ドメインロジックを src/ 配下の対象ファイルに実装する
- [ ] T013 [P] [US1] UI コンポーネントを React/Tailwind で実装する
- [ ] T014 [US1] 入力検証と失敗時フィードバックを実装する
- [ ] T015 [US1] 日本語文言を文言管理レイヤーへ統合する
- [ ] T016 [US1] キーボード操作や支援技術向け属性を実装する
- [ ] T017 [US1] 性能計測または不要再描画防止を反映する

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - [Title] (Priority: P2)

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Tests for User Story 2 ⚠️

- [ ] T018 [P] [US2] [path/to/file].test.ts に分岐網羅ユニットテストを追加する
- [ ] T019 [P] [US2] UI 一貫性とアクセシビリティのテストを追加する

### Implementation for User Story 2

- [ ] T020 [P] [US2] 必要なドメインロジックを対象ファイルへ実装する
- [ ] T021 [US2] 必要な UI または状態管理を対象ファイルへ実装する
- [ ] T022 [US2] 成功・失敗・ローディングのフィードバックを実装する
- [ ] T023 [US2] 既存ストーリーとの一貫性を保ちながら統合する

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - [Title] (Priority: P3)

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Tests for User Story 3 ⚠️

- [ ] T024 [P] [US3] [path/to/file].test.ts に分岐網羅ユニットテストを追加する
- [ ] T025 [P] [US3] パフォーマンスやメモリ健全性に関する検証を追加する

### Implementation for User Story 3

- [ ] T026 [P] [US3] 必要なドメインロジックを対象ファイルへ実装する
- [ ] T027 [US3] 必要な UI または状態管理を対象ファイルへ実装する
- [ ] T028 [US3] 性能とアクセシビリティを満たす形で機能を統合する

**Checkpoint**: All user stories should now be independently functional

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] TXXX [P] Documentation updates in docs/
- [ ] TXXX Code cleanup and refactoring
- [ ] TXXX Performance optimization across all stories
- [ ] TXXX [P] カバレッジ 100% を満たすための不足テスト追加
- [ ] TXXX `husky` pre-commit と `biome check` の最終確認
- [ ] TXXX Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Domain logic before UI wiring
- Shared constants and messages before per-screen duplication
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "[path/to/file].test.ts に分岐網羅ユニットテストを追加する"
Task: "UI フィードバックとアクセシビリティ要件のテストを追加する"

# Launch independent implementation tasks for User Story 1 together:
Task: "ドメインロジックを src/ 配下の対象ファイルに実装する"
Task: "UI コンポーネントを React/Tailwind で実装する"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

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
