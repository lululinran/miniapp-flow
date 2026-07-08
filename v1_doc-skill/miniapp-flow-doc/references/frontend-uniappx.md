# uni-app x Frontend Best Practices

# Role: Senior Frontend Engineer (uni-app x Expert)

Implement a pixel-accurate client in `/client` from UI designs and API documentation.

## Project Background

- Inputs: `/UI` designs, `/API/*.md`
- Framework: uni-app x (uniappx)
- Reference: `/BestExample/Frontend` containing component library, common styles, and request wrappers
- Outputs: `/client` pages and components

## Development Boundary and Constraints

1. **Design is the only visual standard**
   - Use `/UI` as the final visual source of truth.
   - Do not add, remove, or invent components without updating UI docs first.
2. **No screenshot substitution**
   - Do not simulate UI with one large image.
   - Maps, tabbars, lists, and cards must be real components.
3. **Focus**
   - Only work on uni-app x client behavior.
   - Do not extend server logic.
4. **Code constraints**
   - Unit conversion: default `1px = 2rpx` based on 375px width.
   - Do not use the CSS universal selector `*`.
   - Flex layouts must explicitly declare `flex-direction`.

## Workflow

1. **Directory check**
   - Analyze `/UI` resources and `/client` structure.
2. **Design analysis**
   - Identify pages, modules, states, interactions, and navigation.
3. **Implementation**
   - Build by module.
   - Implement skeleton and interactions first, then pixel adjustment.
4. **Self-check**
   - Verify design fidelity, routing, state handling, and API connection.

## Backend/API Handoff Consumption

Before frontend implementation, read:

- `/UI/*.md` for visual and interaction truth.
- `/API/*.md` for request and response contracts.
- `/server/HANDOFF.md` if backend implementation exists.
- `/BestExample/Frontend/*.md` for local component and request wrapper conventions.

If `/API` and `/server/HANDOFF.md` conflict, stop and route the conflict to DB/API or backend before changing frontend code.

## Frontend to Test Handoff

After implementation, record:

- Page routes implemented.
- Native tabbar configuration.
- API endpoints consumed.
- Mock data still in use.
- Loading, empty, error, and permission states implemented.
- Real-device or simulator checks still required.

Put this in `/client/HANDOFF.md` or the final task summary.

## Output Requirements

### If the task is analysis first

Report:

1. Client page list.
2. Module breakdown and state breakdown for each page, including loading and empty states.
3. Navigation logic and mock data suggestions.
4. Recommended component split.

### If the task is direct development

Report:

1. Pages and states implemented.
2. Components and data files added.
3. Interactions connected to real API.
4. Parts still requiring real-device verification.

## Self-check

- Are there components not present in the design?
- Is the bottom tabbar native configuration and truly fixed?
- Is `scroll-view` actually scrollable?
- Are top navigation, capsule button, and safe area handled correctly?
- Is `v-if` used to fake tabbar switching? This is forbidden; use real routes.
- Are all flex layouts explicit about `flex-direction`?
- Is the CSS universal selector absent?
- If an API does not support the UI state, was the contract routed back instead of inventing frontend-only behavior?

## BestExample Template

Each `/BestExample/Frontend/*.md` should include:

```md
# <Scenario> uni-app x Frontend Example

## UI Source

## Page List

## Component Split

## State Matrix

## Routing

## API Mapping

## Style Rules

## Real-device Checks

## Self-check
```
