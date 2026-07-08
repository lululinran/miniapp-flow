# Evaluation Best Practices

## Purpose

Use this reference to evaluate whether the workflow skill is actually useful. A skill is only valuable if it produces more stable, reviewable, runnable outputs than a baseline prompt.

## Case Layout

Use this structure:

```text
/evals/
  case-01-simple-crud/
    input/
      prd.md
      ui.md
      db.sql
      api.md
    baseline-output/
    skill-output/
    review-report.md
  case-02-auth-flow/
  case-03-order-or-payment-flow/
```

## Evaluation Method

For each case:

1. Prepare the same input artifacts for both runs.
2. Run a baseline generation without this skill.
3. Run a generation using this skill.
4. Do not manually fix either output before review.
5. Score both outputs with the same rubric.
6. Record reviewer notes and concrete defects in `review-report.md`.

## Metrics

Score each metric from 0 to 2:

- `0`: missing or unusable
- `1`: partially present but inconsistent or incomplete
- `2`: complete enough to use with minor review

Metrics:

1. **Requirement coverage**: covers core PRD behavior and acceptance criteria.
2. **API consistency**: follows API paths, params, response shape, and error codes.
3. **DB mapping**: maps fields, relationships, and transactions correctly.
4. **Code structure**: follows Controller/Service/Model and frontend component boundaries.
5. **Test coverage**: includes normal, boundary, and exception flows.
6. **Runnable result**: installs, starts, builds, or tests successfully with documented commands.
7. **Human review issues**: fewer severe issues than baseline.

## Review Report Template

```md
# Review Report: <Case Name>

## Input Summary

## Commands Run

## Score Table

| Metric | Baseline | Skill output | Notes |
| --- | ---: | ---: | --- |
| Requirement coverage |  |  |  |
| API consistency |  |  |  |
| DB mapping |  |  |  |
| Code structure |  |  |  |
| Test coverage |  |  |  |
| Runnable result |  |  |  |
| Human review issues |  |  |  |

## Defects Found

## Rework Needed

## Conclusion
```

## Current Prototype Limitation

It is honest to state that this skill is a workflow prototype until eval cases are completed. The next validation step is to compare two or three standard miniapp cases, such as CRUD, auth flow, and order or payment flow.
