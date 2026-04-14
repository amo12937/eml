# Feature Specification: [FEATURE NAME]

**Feature Branch**: `[###-feature-name]`  
**Created**: [DATE]  
**Status**: Draft  
**Input**: User description: "$ARGUMENTS"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - [Brief Title] (Priority: P1)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently - e.g., "Can be fully tested by [specific action] and delivers [specific value]"]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]
2. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 2 - [Brief Title] (Priority: P2)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 3 - [Brief Title] (Priority: P3)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

[Add more user stories as needed, each with an assigned priority]

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- What happens when [boundary condition]?
- How does system handle [error scenario]?
- 画面幅や入力手段が変わっても、同じ情報と操作結果を提示できるか？
- ローディング、成功、失敗、入力不正時に、利用者が状態を判別できるか？

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: System MUST [specific capability, e.g., "allow users to create accounts"]
- **FR-002**: System MUST [specific capability, e.g., "validate email addresses"]  
- **FR-003**: Users MUST be able to [key interaction, e.g., "reset their password"]
- **FR-004**: System MUST [data requirement, e.g., "persist user preferences"]
- **FR-005**: System MUST [behavior, e.g., "log all security events"]

*Example of marking unclear requirements:*

- **FR-006**: System MUST authenticate users via [NEEDS CLARIFICATION: auth method not specified - email/password, SSO, OAuth?]
- **FR-007**: System MUST retain user data for [NEEDS CLARIFICATION: retention period not specified]

### Language & Localization Requirements *(mandatory)*

- **LR-001**: ドキュメント、コード内コメント、テスト名、コミットメッセージは MUST 日本語で記述する。
- **LR-002**: アプリケーション表示文言は MUST 日本語を基準とし、将来の他言語対応が可能な構造で管理する。

### Quality & Test Requirements *(mandatory)*

- **QR-001**: すべての条件分岐に対して MUST ユニットテストを作成する。
- **QR-002**: すべてのテストは MUST AAA パターンに従う。
- **QR-003**: 各テストは MUST 1 つの振る舞いのみを検証し、1 テスト 1 アサーションを守る。
- **QR-004**: テストファイルは MUST プロダクトコードと同じディレクトリに配置し、
  `*.ts` に対して `*.test.ts` を用いる。
- **QR-005**: テストは MUST 独立し、実行順序に依存せず、外部依存をモックする。
- **QR-006**: テストカバレッジは MUST 100% とする。
- **QR-007**: `husky` の `pre-commit` で `biome check`、自動修正、テスト通過、
  カバレッジ 100% 確認を強制する。

### User Experience & Accessibility Requirements *(mandatory)*

- **UX-001**: UI パターンとナビゲーションは MUST 一貫しており、予測可能である。
- **UX-002**: 対象デバイス間で表示される情報は MUST 同一である。
- **UX-003**: ユーザー操作に対して MUST 明確なフィードバックを提供する。
- **UX-004**: アクセシビリティは MUST 最低でも WCAG 2.1 AA を満たす。

### Performance Requirements *(mandatory)*

- **PR-001**: 各種リソースやデータのロード時間は MUST 1 秒未満とする。
- **PR-002**: 通常操作時の描画は MUST 60FPS を下回らない。
- **PR-003**: データ取得を伴う機能は MUST 効率的な取得戦略を備える。
- **PR-004**: 実装は MUST メモリリーク防止とメモリ使用量最適化を考慮する。

### Key Entities *(include if feature involves data)*

- **[Entity 1]**: [What it represents, key attributes without implementation]
- **[Entity 2]**: [What it represents, relationships to other entities]

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: [Measurable metric, e.g., "Users can complete account creation in under 2 minutes"]
- **SC-002**: [Measurable metric, e.g., "System handles 1000 concurrent users without degradation"]
- **SC-003**: [User satisfaction metric, e.g., "90% of users successfully complete primary task on first attempt"]
- **SC-004**: [Business metric, e.g., "Reduce support tickets related to [X] by 50%"]
- **SC-005**: すべての必須テストが通過し、カバレッジ 100% を維持する。
- **SC-006**: 主要操作で利用者が状態変化を即時に認識できる。

## Assumptions

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right assumptions based on reasonable defaults
  chosen when the feature description did not specify certain details.
-->

- [Assumption about target users, e.g., "Users have stable internet connectivity"]
- [Assumption about scope boundaries, e.g., "Mobile support is out of scope for v1"]
- [Assumption about data/environment, e.g., "Existing authentication system will be reused"]
- [Dependency on existing system/service, e.g., "Requires access to the existing user profile API"]
