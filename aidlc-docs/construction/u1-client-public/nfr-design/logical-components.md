# U1 Logical Components

| Component | Responsibility | Pattern support |
| --- | --- | --- |
| Route Loader | Loads public, guest, and staff-shell route modules on demand. | Route-level code splitting. |
| Asset Policy | Selects responsive images and lazy-loads non-critical media. | Mobile performance and static asset caching. |
| Async State Controller | Represents loading, ready, empty, invalid, and failed request states. | Consistent contextual feedback. |
| Safe Read Retry Policy | Limits automatic retry to idempotent reads and exposes explicit retry for users. | Resilience without duplicate writes. |
| Feedback Region | Presents field validation, page-level outcomes, and retry actions accessibly. | WCAG status and error communication. |
| Session Context Provider | Fetches/holds actor context derived from secure backend-managed sessions. | HttpOnly session boundary and route guard UX. |
| Route Guard | Redirects unauthenticated/unauthorized client navigation while relying on backend enforcement. | Protected guest/staff routes. |
| Client API Adapter | Maps backend-owned contracts into UI view models and known error outcomes. | Contract isolation and freshness control. |
| Cache Policy | Applies static-asset caching and request-fresh or short-lived dynamic data behavior. | Correct availability/quote/payment display. |
| Content Security Policy Configuration | Defines browser resource-origin constraints at deploy time. | XSS and third-party resource reduction. |
| Development Diagnostic Logger | Emits redacted console diagnostics for local troubleshooting. | Approved deferred-observability posture. |

## Component Interaction Rules

1. A route requests data through a client API adapter.
2. The adapter applies cache/freshness rules and returns an async state to the route component.
3. The feedback region renders validation, empty, expected failure, or retry actions from that state.
4. The safe read retry policy may retry reads only; commands require an explicit user retry/new submission.
5. Session context and route guards shape client navigation, but every protected backend call remains server-authorized.
6. Development diagnostics may record redacted failure context; no production telemetry component is introduced in this release.

## Deferred Components

- Production telemetry adapter and request-correlation propagation.
- Client-side performance analytics collector.
- Offline queueing, service-worker caching, and background synchronization.

These are deferred to a later release by the approved observability resolution.
