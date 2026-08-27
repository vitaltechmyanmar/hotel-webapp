# U1 Technology Stack Decisions

## Approved Stack

| Area | Decision | Rationale |
| --- | --- | --- |
| Language | TypeScript | Provides static checking for client state, adapters, forms, and service response mapping. |
| UI library | React | Supports composable, testable components for public, guest, and staff-shell routes. |
| Build tool | Vite | Provides a modern client build and development workflow appropriate for an independently deployable frontend. |
| Routing | Component-based React routing solution | Supports public, guest-protected, and role-aware staff route boundaries; exact library/version is selected during implementation planning. |
| Styling | Component-scoped or token-driven styling system | Supports responsive visual consistency and WCAG 2.2 AA implementation; exact library is selected during implementation planning. |
| Session model | Backend-managed secure HttpOnly cookies | Keeps session secrets out of client-managed token storage and makes backend services authoritative. |
| Testing | Component/unit, adapter, accessibility, and end-to-end test layers | Meets the approved U1 automated validation scope. |
| Client contracts | Maintained frontend adapters to backend-owned documented APIs | Avoids duplicated business rules and honors the approved no-shared-package repository strategy. |

## Implementation Constraints

- Exact package versions must be selected and pinned in the code-generation plan before dependencies are installed.
- Selected routing, styling, test, and accessibility packages must be compatible with the chosen React, TypeScript, and Vite versions.
- The frontend remains in `frontend/` at the workspace root; implementation code is never placed in `aidlc-docs/`.
- No framework or package choice transfers backend business authority to the client.

## Deferred Technical Decisions

- Exact React/Vite/TypeScript versions and package manager.
- Specific routing, styling, test runner, browser automation, and telemetry libraries.
- CDN, hosting, caching, monitoring vendor, and CI/CD implementation.

These items are deferred so they can be selected as a compatible pinned set during code-generation planning.
