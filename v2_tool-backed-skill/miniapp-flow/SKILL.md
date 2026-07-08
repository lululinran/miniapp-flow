---
name: miniapp-flow
description: Use when a user wants an AI-assisted miniapp or full-stack workflow prototype, staged project generation, Egg.js plus uni-app x handoffs, tool-backed checks, or evaluation of whether a skill reduces rework.
---

# Miniapp Flow

## Overview

Use this skill as a workflow controller, not as a one-shot project generator. It turns raw requirements into staged artifacts with clear boundaries, handoffs, validation gates, and evaluation notes.

This is a prototype workflow skill. Treat its value as unproven until it is evaluated against baseline outputs.

Core chain:

```text
Requirements -> PRD + UI
PRD + UI -> DB + API
DB + API -> server code
server code + DB + API -> frontend code + tests
tests passing -> deployment summary
```

## When to Use

Use this skill when the request involves:

- Turning product requirements into a miniapp or full-stack project.
- Coordinating PRD, UI, DB, API, Egg.js backend, uni-app x frontend, tests, and deployment.
- Splitting work across specialized agents or phases.
- Reducing context confusion between frontend, backend, database, and testing work.
- Evaluating whether a skill-driven workflow improves requirement coverage, code structure, runnable results, or review burden.

Do not use it for a single isolated bugfix, a small component edit, or a project that does not need staged artifact handoffs.

## Operating Principles

- **Progressive disclosure**: keep the main skill small; load stage references only when needed.
- **Clear boundary**: each stage reads only its allowed inputs and produces its own outputs.
- **Validation-first**: a stage is not complete until its acceptance checks are satisfied or failures are routed back to the right upstream artifact.
- **Human checkpoints**: unresolved assumptions must be written down before code generation.
- **Evaluation mindset**: compare skill output against a baseline before claiming the workflow is useful.

## Required Stage Order

Do not skip stages unless the user explicitly provides a completed artifact for that stage.

1. Requirements intake and scope lock
2. PRD and UI design
3. DB schema and API contract
4. Egg.js server implementation
5. uni-app x frontend implementation and test cases
6. End-to-end verification and deployment notes

Each stage must create or update a best-practice Markdown example under `/BestExample/<Stage>/` before using that stage's pattern as implementation guidance. If a best example already exists, read it first and follow it unless it conflicts with the current PRD, UI, DB, or API.

## Stage Boundary Table

| Stage | Required inputs | Required outputs | Acceptance gate |
| --- | --- | --- | --- |
| Requirements intake | User request, existing files | Scope notes, assumptions, open questions | Core user goal, platform, roles, and non-goals are explicit |
| PRD + UI | Requirements | `/PRD/*.md`, `/UI/*.md`, `/BestExample/PRD_UI/*.md` | Features, pages, states, navigation, and acceptance criteria are mapped |
| DB + API | `/PRD`, `/UI` | `/DB/*.sql`, `/API/*.md`, `/BestExample/DB_API/*.md` | DB fields, API params, responses, errors, auth, and transactions align |
| Server | `/DB`, `/API`, `/BestExample/Logic` | `/server`, backend tests | Controller/Service/Model layering and API response contracts are verified |
| Frontend + tests | `/UI`, `/API`, server contract | `/client`, frontend checks, integration notes | Pages, states, routes, and API calls match UI/API contracts |
| Test + deploy | All artifacts | `/TEST_REPORT.md`, `/DEPLOYMENT.md` | Relevant checks pass or failures are routed to owner stages |

## Artifact Map

Use these directories as the canonical project contract:

```text
/PRD/                 Product requirements and acceptance criteria
/UI/                  UI designs, page specs, assets, and interaction notes
/DB/                  SQL schema, migrations, seed data, and field notes
/API/                 API contract Markdown files
/BestExample/         Stage-specific best-practice examples
/server/              Egg.js backend implementation and tests
/client/              uni-app x client implementation
/test/                Cross-project or integration tests when applicable
/evals/               Baseline vs skill-output evaluation cases
```

## Reference Routing

Load only the reference needed for the current stage:

- Requirements, stage gates, and artifact rules: read [workflow.md](references/workflow.md).
- PRD and UI stage: read [prd-ui.md](references/prd-ui.md).
- DB and API contract stage: read [db-api.md](references/db-api.md).
- Egg.js backend implementation: read [backend-eggjs.md](references/backend-eggjs.md).
- uni-app x client implementation: read [frontend-uniappx.md](references/frontend-uniappx.md).
- Final verification and deployment: read [testing-deployment.md](references/testing-deployment.md).
- Workflow evaluation and baseline comparison: read [evaluation.md](references/evaluation.md).

## Tool-backed Helpers

Use scripts when the needed project files exist. They are checks, not replacements for reasoning:

```bash
node scripts/check-egg-structure.js <project-root>
node scripts/validate-api-format.js <project-root>
bash scripts/run-tests.sh <project-root>
```

- `check-egg-structure.js`: checks whether an Egg.js backend has expected `app/controller`, `app/service`, router, config, and test structure.
- `validate-api-format.js`: checks whether `/API/*.md` files include endpoint, response, error, and DB mapping sections.
- `run-tests.sh`: discovers common Node/Egg.js test scripts and runs the narrowest available test command.

If a script fails, route the failure to the owning stage instead of editing code blindly.

## Stage Gates

Before moving to the next stage, verify:

- The current stage has concrete files in the expected directory.
- The stage output is consistent with all previous artifacts.
- `/BestExample/<Stage>/` contains an applicable Markdown example.
- Open questions, assumptions, and rejected choices are recorded in the stage artifact.
- Tests or review checks appropriate to the stage have been run or explicitly marked pending with a reason.

If a later artifact contradicts an earlier one, update the earlier source of truth first instead of silently patching downstream code.

## Failure Feedback Loop

When a check fails, route the failure to the owning stage:

| Failure | Route back to | Required action |
| --- | --- | --- |
| Requirement missing or ambiguous | PRD/UI | Update PRD acceptance criteria or UI state definition |
| UI cannot be implemented with documented API | DB/API | Add or change endpoint contract before frontend patching |
| DB field missing for API behavior | DB/API | Update schema and mapping notes before server patching |
| Controller response differs from API docs | Server or API | Fix implementation if API is correct; otherwise revise API first |
| Frontend state not covered by UI spec | PRD/UI | Add the missing UI state before implementing it |
| Test failure exposes contract mismatch | Owning upstream artifact | Patch the contract, then downstream code and tests |

Never bury a contract failure by only patching generated code.

## Output Contract

When asked to generate or implement a project, report:

1. Current stage completed.
2. Files created or updated.
3. Contract decisions made.
4. Tests or checks run.
5. Remaining risks or the next stage.

Never claim 100% pass rate unless the relevant test command actually ran and passed.

## Evaluation Contract

For serious use, create at least one case under `/evals/` with:

- `input/`: PRD, UI, DB, and API inputs.
- `baseline-output/`: output from an ordinary prompt without this skill.
- `skill-output/`: output generated with this skill.
- `review-report.md`: comparison using requirement coverage, API consistency, DB mapping, code structure, test coverage, runnable result, and human review issues.

Do not present the skill as mature until at least two or three cases have been compared.
