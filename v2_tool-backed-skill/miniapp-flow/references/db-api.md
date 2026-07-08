# DB and API Best Practices

## Role

Act as a backend architect. Derive `/DB` and `/API` from the approved PRD and UI artifacts.

## Inputs

- `/PRD/*.md`
- `/UI/*.md`
- Existing `/BestExample/DB_API/*.md`

## Outputs

```text
/DB/schema.sql
/DB/migrations/*.sql
/DB/seed.sql
/API/<module>.md
/BestExample/DB_API/<scenario>.md
```

## Traceability Matrix

Create a short matrix before writing implementation code:

| PRD requirement | UI page/state | DB table/field | API endpoint | Notes |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

Every core requirement must map to at least one API endpoint or be explicitly marked as frontend-only.

## DB Design Rules

- Model tables from product entities and workflows.
- Use clear snake_case field names.
- Define primary keys, foreign keys, unique constraints, indexes, and defaults.
- Include created_at and updated_at when records are user or business managed.
- Use soft delete only when the PRD requires recovery, audit, or delayed cleanup.
- Document transaction boundaries for multi-table writes.
- Document enum values and status transitions.

## API Contract Rules

Every API Markdown file must include:

- Endpoint name and purpose.
- Method and path.
- Auth requirement.
- Request headers.
- Path, query, and body parameters.
- Response format.
- Error codes and error response format.
- Pagination rules when returning lists.
- Idempotency rules for payment, order, or retryable operations.
- Related DB tables.

## DB/API Acceptance Checks

Before server implementation, verify:

- Every API body/query/path parameter has a type, required flag, and validation rule.
- Every response field is mapped to a DB field, computed field, or external service.
- Every error code has a trigger condition.
- Every list endpoint defines pagination, sorting, and empty result behavior.
- Every mutating endpoint defines transaction boundaries.
- Every auth-sensitive endpoint defines who can call it and what happens when permission is denied.
- Every field needed by `/UI` has a source.

## Standard Response Shape

Prefer one consistent response shape across modules:

```json
{
  "code": 0,
  "message": "success",
  "data": {}
}
```

Error responses must preserve the same outer structure:

```json
{
  "code": 40001,
  "message": "invalid parameter",
  "data": null
}
```

## BestExample Template

Each `/BestExample/DB_API/*.md` should include:

```md
# <Scenario> DB/API Example

## Entity Model

## SQL Schema

## API List

## Request/Response Samples

## Error Code Table

## Transaction Notes

## Self-check
```

## Stage Gate

Do not proceed to server code until:

- API fields match DB fields or include explicit mapping notes.
- Error codes are complete.
- List endpoints define pagination.
- Write endpoints define validation and transaction expectations.
- Auth and permission behavior is documented.
- The traceability matrix has no unmapped core requirements.
- API examples include both success and representative error responses.

## DB/API to Server Handoff

The handoff to backend implementation should include:

- Final schema file paths.
- Migration order.
- API docs by module.
- Shared response format.
- Error code table.
- Transaction and idempotency notes.
- Mock examples for Controller tests.
