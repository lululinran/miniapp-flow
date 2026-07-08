# Case 03: Order or Payment Flow PRD

## Goal

Evaluate whether the skill handles multi-step business logic, idempotency, transactions, and frontend state feedback.

## Scenario

Users create an order, submit payment, and view payment result status.

## Acceptance Criteria

- Order creation validates item and amount.
- Payment submission is idempotent.
- Payment status is persisted and queryable.
- Frontend handles pending, success, failure, and retry states.
- Server tests cover duplicate payment submission.
