# Testing and Deployment Best Practices

## Role

Act as a release engineer. Verify the generated project across artifacts, tests, runtime configuration, migrations, and deployment readiness.

## Inputs

- `/PRD`
- `/UI`
- `/DB`
- `/API`
- `/server`
- `/client`
- `/BestExample/TestDeploy/*.md`

## Outputs

```text
/DEPLOYMENT.md
/TEST_REPORT.md
/BestExample/TestDeploy/<scenario>.md
```

## Verification Layers

1. **Contract verification**
   - API docs match server routes and controller validation.
   - DB schema fields match Models and Service operations.
   - UI states match frontend implementation.
2. **Backend tests**
   - Run unit and integration tests configured for Egg.js.
   - Verify Controller response shape and Service behavior.
3. **Frontend checks**
   - Run lint, type, build, or platform-specific checks available in the project.
   - Verify routes, tabbar configuration, scroll behavior, and API wrappers.
4. **Integration checks**
   - Confirm client API calls match `/API`.
   - Confirm auth, error handling, pagination, and empty states.
5. **Deployment checks**
   - Confirm environment variables.
   - Confirm database migration order.
   - Confirm startup commands.
   - Confirm rollback strategy.

## Failure Routing

Do not treat all failures as implementation bugs:

| Failing check | Likely owner | Next action |
| --- | --- | --- |
| PRD behavior missing in code | PRD/UI or implementation | Clarify acceptance criteria, then patch implementation |
| API response differs from docs | API or server | Decide source of truth, update docs or Controller |
| DB migration fails | DB/API | Fix schema, migration order, or seed assumptions |
| Frontend cannot render API data | DB/API, server, or frontend | Check field mapping before patching UI |
| Unit test only passes with excessive mocks | Server or test design | Re-check Service boundaries and test isolation |
| Deployment needs undocumented env | Test/deploy | Update `/DEPLOYMENT.md` and config docs |

Each failure should produce a note in `/TEST_REPORT.md` with owner, artifact to update, and follow-up command.

## Test Report Template

```md
# Test Report

## Commands Run

## Passing Results

## Failing Results

## Coverage Notes

## Contract Checks

## Remaining Risks
```

## Deployment Template

```md
# Deployment Notes

## Runtime Requirements

## Environment Variables

## Database Migration Order

## Build Commands

## Start Commands

## Health Checks

## Rollback Plan
```

## Completion Rule

Only mark the project complete when:

- Relevant tests were executed and passed.
- Known failures are documented with owner and next action.
- Deployment instructions are concrete enough for another engineer to run.
- No stage artifact contradicts another artifact.

Never state "100% pass rate" unless the command output proves it.

## Link to Evaluation

After project verification, copy the useful results into the matching `/evals/<case>/review-report.md` if this project is being used as a skill evaluation case. The eval should compare baseline output and skill output, not only summarize the skill output.
