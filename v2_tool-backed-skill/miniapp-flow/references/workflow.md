# Workflow Best Practices

## Purpose

Use this reference to coordinate the whole Agent project-generation pipeline. The pipeline is contract-driven: every later artifact must be derived from earlier approved artifacts.

## Stage Sequence

1. **Requirements intake**
   - Capture user goals, target platform, roles, core workflows, non-goals, and constraints.
   - Identify missing information that blocks PRD or UI.
   - Record assumptions explicitly instead of hiding them in code.
2. **PRD + UI**
   - Produce product requirements, acceptance criteria, page list, states, interactions, and navigation.
   - UI is the visual source of truth for frontend implementation.
3. **DB + API**
   - Derive tables, fields, indexes, relationships, and transactions from PRD and UI.
   - Define request/response contracts, error codes, auth, pagination, and idempotency.
4. **Server code**
   - Implement Egg.js models, services, controllers, routers, config, and tests from DB and API.
5. **Frontend code + tests**
   - Implement uni-app x pages and components from UI and API.
   - Add mock or real API connection tests according to project maturity.
6. **Final test + deploy**
   - Run backend, frontend, and integration checks.
   - Produce deployment notes, environment variables, migration order, and rollback notes.

## Stage Contract Pattern

Every stage must state these fields before work starts:

```md
# <Stage Name>

## Inputs

## Outputs

## Acceptance Gate

## Assumptions

## Handoff Notes

## Failure Routing
```

Use this pattern even for small projects. It prevents the agent from relying on hidden conversation context.

## BestExample Requirement

Every stage needs a Markdown best-practice example:

```text
/BestExample/PRD_UI/*.md
/BestExample/DB_API/*.md
/BestExample/Logic/*.md
/BestExample/Frontend/*.md
/BestExample/TestDeploy/*.md
```

If the project lacks the stage example, create a concise example before implementation. The example should include:

- Target scenario.
- File layout.
- Naming conventions.
- Good output sample.
- Common mistakes.
- Self-check checklist.

## Contract Rules

- PRD owns product behavior.
- UI owns visual layout, page structure, states, and navigation.
- DB owns persistence, constraints, and data integrity.
- API owns request/response shape and error semantics.
- Server owns business behavior and transactions.
- Client owns rendering, local interaction state, and API consumption.
- Tests own proof that contracts are honored.

## Handoff Checklist

Before each stage handoff, confirm:

- Inputs exist and are readable.
- Outputs are written to the expected directory.
- Names match across PRD, UI, DB, API, server, and client.
- Error states are defined before implementation.
- Test strategy exists before code is considered complete.

## Handoff Packet

Each stage should produce a short handoff packet for the next stage:

| From | To | Packet contents |
| --- | --- | --- |
| Requirements | PRD/UI | Goals, users, roles, scope, non-goals, assumptions |
| PRD/UI | DB/API | Feature list, user journeys, page states, required data, permissions |
| DB/API | Server | SQL schema, endpoint docs, error codes, auth, transaction rules |
| Server | Frontend | Implemented endpoints, response examples, auth flow, mock data, known gaps |
| Frontend | Test/deploy | Pages, routes, API usage, platform checks, unresolved device risks |

Do not move downstream with only verbal context. Write the handoff in the relevant artifact or `HANDOFF.md`.

## Conflict Handling

When artifacts conflict, prefer the upstream source of truth:

1. PRD for user-visible behavior.
2. UI for visual presentation and navigation.
3. DB for persistence constraints.
4. API for cross-boundary contracts.
5. Code only when it reveals an implementation constraint that must be reflected upstream.

Update the source artifact first, then regenerate or patch downstream artifacts.

## Failure Feedback Loop

When tests or review fail, classify the failure before patching:

| Failure type | Owning stage | Example fix |
| --- | --- | --- |
| Missing product behavior | PRD/UI | Add acceptance criteria and affected UI state |
| Endpoint cannot support UI | DB/API | Revise endpoint contract and related DB fields |
| Wrong DB field or relationship | DB/API | Update schema, migration, and mapping notes |
| Business rule implemented in Controller | Server | Move logic into Service and add tests |
| Frontend invents behavior not in UI | PRD/UI | Either remove behavior or update UI/PRD first |
| Test exposes ambiguous contract | Upstream contract owner | Clarify artifact, then update code |

This loop is the main difference between a workflow skill and a long prompt. The agent should repair the contract, not only the generated code.

## Rework Tracking

For each generated project, record:

- Number of downstream files changed because of upstream ambiguity.
- Number of API/DB mismatches found after server implementation.
- Number of UI/API mismatches found after frontend implementation.
- Number of human review issues by severity.
- Commands that proved the result runnable or not runnable.

Use these notes later in `/evals/*/review-report.md`.
