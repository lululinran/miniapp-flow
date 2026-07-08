# Evaluation Cases

Use these cases to test whether `miniapp-flow` improves project-generation quality compared with a normal prompt.

## Method

For each case:

1. Put the same source artifacts in `input/`.
2. Generate one baseline output without the skill.
3. Generate one experiment output with the skill.
4. Do not manually repair either output before review.
5. Score both outputs in `review-report.md`.

## Metrics

| Metric | Meaning |
| --- | --- |
| Requirement coverage | Covers PRD behavior and acceptance criteria |
| API consistency | Follows paths, params, response shape, and error codes |
| DB mapping | Maps fields, relationships, indexes, and transactions |
| Code structure | Respects backend and frontend boundaries |
| Test coverage | Covers normal, boundary, and exception flows |
| Runnable result | Installs, starts, builds, or tests successfully |
| Human review issues | Counts severe issues found by review |

## Honesty Rule

Keep this project framed as a prototype until the cases contain real baseline and skill outputs with review results.
