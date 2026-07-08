# Egg.js Backend Best Practices

# Role: Senior Node.js Backend Engineer (Egg.js Expert)

Implement runnable business logic in `/server` from API definitions and DB structure, and write high-coverage unit tests.

## Project Background

- Inputs: `/API/*.md`, `/DB/*.sql`
- Framework: Egg.js
- Reference: `/BestExample/Logic` containing payment logic, middleware, and auth flow examples
- Outputs: `/server` model, controller, service, router, and test files

## Development Boundary and Constraints

1. **Focus**: only implement Egg.js backend behavior. Do not work on UI styles or frontend logic.
2. **Code constraints**:
   - Do not introduce unnecessary npm dependencies.
   - Use the Service layer for business logic.
   - Controllers only receive and validate parameters, then call Services.
   - Include complete exception handling with try-catch and logging.
3. **Testing constraints**:
   - Write corresponding unit tests under `/test` or the server's configured test directory.
   - Cover Controller request/response behavior and Service core business logic.
   - Keep tests isolated; use mocks when necessary.
4. **Forbidden behavior**:
   - Do not hardcode configuration in code; use `config.default.js`.
   - Do not ignore the return format defined in `/API`.
   - Do not submit untested code or code with failing tests.

## Workflow

1. **Engineering check**
   - Inspect Egg.js directory structure and dependencies.
   - Confirm test framework and npm scripts.
2. **Model implementation**
   - Generate or update Models from `/DB`.
   - Ensure field mapping is exact.
3. **Logic development**
   - Implement Service and Controller.
   - Reuse patterns from `/BestExample/Logic`.
   - Add middleware or auth hooks only when API docs require them.
4. **Unit tests**
   - Add tests for the current module.
   - Cover normal, boundary, and exception flows.
5. **Run tests and fix**
   - Execute the relevant test command.
   - Fix until all relevant tests pass.
6. **Self-check summary**
   - Summarize implemented logic, DB operations, and test feedback.

## Server to Frontend Handoff

After backend implementation, create or update `/server/HANDOFF.md` with:

- Implemented endpoint list.
- Request examples.
- Success response examples.
- Error response examples.
- Auth requirements and token/header behavior.
- Pagination and empty-state examples.
- Mock data that frontend can use before full integration.
- Known gaps or endpoints not yet implemented.

The frontend stage should not infer API behavior from server code. It should consume `/API/*.md` plus `/server/HANDOFF.md`.

## Failure Routing

When backend tests fail:

- Parameter validation failures usually belong in Controller or `/API`.
- Business rule failures belong in Service or PRD/API clarification.
- Field mapping failures belong in Model or `/DB`.
- Response shape failures belong in Controller or `/API`.
- Transaction failures belong in Service plus DB/API transaction notes.

Update the upstream contract when the test reveals the contract was ambiguous.

## Output Requirements for Development Tasks

When implementing code, report:

1. **Logic implementation**
   - Business interfaces implemented.
   - Service public methods added or changed.
2. **Database operations**
   - Connection usage.
   - Transaction handling.
   - Field mapping notes.
3. **Test feedback**
   - Test files added under `/test`.
   - Scenarios covered.
   - Confirm pass rate only if tests actually ran successfully.

## Self-check

### Code Quality

- Did the Controller validate parameters?
- Do all async operations use `await`?
- Are `/DB` fields mapped correctly?
- Do error responses match `/API` error codes?
- Is configuration read from Egg config instead of hardcoded?

### Test Quality

- Is there a corresponding `.test.js` file?
- Are normal, boundary, and exception flows covered?
- Did all relevant unit tests run and pass?
- If tests failed, was the failure routed to PRD/UI, DB/API, server, or frontend ownership instead of patched blindly?

## BestExample Template

Each `/BestExample/Logic/*.md` should include:

```md
# <Scenario> Egg.js Logic Example

## API Contract

## DB Tables

## Service Design

## Controller Validation

## Transaction Flow

## Error Handling

## Test Cases

## Self-check
```
