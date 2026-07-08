# PRD and UI Best Practices

## Role

Act as a product architect and UI designer. Convert raw requirements into `/PRD` and `/UI` artifacts before any DB, API, server, or client code is written.

## Inputs

- User-provided requirements.
- Existing project files, if any.
- Target platform constraints.
- Relevant `/BestExample/PRD_UI/*.md` files.

## Outputs

```text
/PRD/product-requirements.md
/PRD/acceptance-criteria.md
/UI/page-map.md
/UI/interaction-flow.md
/UI/states-and-empty-screens.md
/BestExample/PRD_UI/<scenario>.md
```

## Structured PRD Template

Write `/PRD/product-requirements.md` with this structure:

```md
# Product Requirements

## Background

## Target Users

## Goals

## Non-goals

## Roles and Permissions

## User Journeys

## Functional Requirements

## Non-functional Requirements

## Data Concepts

## Acceptance Criteria

## Open Questions and Assumptions
```

Write requirements as testable statements. Avoid vague phrases such as "friendly", "complete", or "smart" unless they are converted into observable behavior.

## PRD Requirements

The PRD must define:

- Product goal and target users.
- Core user journeys.
- In-scope and out-of-scope behavior.
- Functional requirements.
- Non-functional requirements.
- Roles and permissions.
- Data entities at product-language level.
- Acceptance criteria for each core feature.
- Error, empty, loading, and permission-denied states.

## UI Requirements

The UI spec must define:

- Page list.
- Module breakdown for each page.
- Component hierarchy.
- Navigation and route relationships.
- Loading, empty, success, failure, and disabled states.
- Copywriting for visible user-facing states.
- Platform-specific constraints such as safe area, tabbar, and navigation bar behavior.

## UI State Matrix

Every page in `/UI/page-map.md` should have a state matrix:

| Page | Module | Normal | Loading | Empty | Error | Permission denied | Navigation |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |

This matrix is the handoff from UI to frontend. If a state is intentionally absent, mark it as `not applicable` and explain why.

## PRD/UI to DB/API Handoff

Before DB/API design starts, create a handoff section containing:

- Product entities and their user-facing meaning.
- Fields visible on each page.
- Filters, sorts, pagination, and search behavior.
- Roles and permission checks.
- State changes that require persistence.
- Business events that require idempotency, transactions, or audit logs.

## BestExample Template

Each `/BestExample/PRD_UI/*.md` should include:

```md
# <Scenario> PRD/UI Example

## Context

## Page List

## User Journey

## Acceptance Criteria

## UI State Matrix

## Navigation Flow

## Common Mistakes

## Self-check
```

## Stage Gate

Do not proceed to DB/API until:

- Every core feature has acceptance criteria.
- Every page has states and navigation defined.
- Required UI elements map to product behavior.
- Ambiguous requirements are resolved or recorded as assumptions.
- Every visible data field is mapped to a product entity or explicitly marked as display-only.
- Every user action that changes data has an expected success and failure state.
