# Case 02: Auth Flow PRD

## Goal

Evaluate whether the skill handles authentication boundaries across PRD, API, server, frontend, and tests.

## Scenario

Users log in with phone and code, receive a token, view their profile, and log out.

## Acceptance Criteria

- Login validates phone and code.
- Successful login returns a token and user profile.
- Protected APIs reject missing or invalid tokens.
- Frontend stores token through the project-approved storage pattern.
- Expired login state routes the user back to login.
