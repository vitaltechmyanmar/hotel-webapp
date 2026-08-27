# U1 NFR Requirements

## Performance

- **NFR-U1-01:** Under representative mobile-network test conditions, the public home/promotion experience and availability-search UI shall become interactive within 3 seconds.
- **NFR-U1-02:** Public content must avoid blocking the initial interaction on non-critical images, analytics, or optional UI assets.
- **NFR-U1-03:** Form submission prevents duplicate in-flight requests and shows a visible loading state.

## Compatibility and Responsiveness

- **NFR-U1-04:** The frontend shall support the current and previous major versions of evergreen desktop and mobile browsers.
- **NFR-U1-05:** Public, guest, and staff-shell routes shall remain usable on mobile, tablet, and desktop viewport sizes without horizontal scrolling for primary flows.

## Accessibility and Usability

- **NFR-U1-06:** Public, guest, and staff-shell user journeys shall target WCAG 2.2 AA.
- **NFR-U1-07:** Keyboard navigation, visible focus, semantic landmarks, accessible labels, associated validation feedback, and non-color status cues are mandatory for interactive U1 components.
- **NFR-U1-08:** Loading, empty, success, validation, and expected-failure states shall be accessible to assistive technology and offer a clear next action.

## Session and Client Security Boundary

- **NFR-U1-09:** Authentication shall use backend-managed secure HttpOnly cookie sessions; the frontend obtains actor context from authenticated service endpoints.
- **NFR-U1-10:** The frontend shall not place bearer tokens, payment credentials, raw card data, or other secrets in browser local storage, source code, or public configuration.
- **NFR-U1-11:** Route guards are a usability aid only; backend services remain authoritative for authentication and authorization decisions.

## Reliability and Feedback

- **NFR-U1-12:** Client validation errors are shown inline at the related field, while expected backend workflow outcomes are displayed in contextual page-level feedback.
- **NFR-U1-13:** Unexpected request failures present a generic, retry-oriented message and do not reveal technical implementation details.
- **NFR-U1-14:** The client preserves valid search/form input when an expected request failure occurs, unless preserving it would create a privacy risk.

## Maintainability and Testability

- **NFR-U1-15:** The client shall use stable automation attributes on interactive elements, following the approved `{component}-{element-role}` convention.
- **NFR-U1-16:** U1 shall include component/unit tests, API-adapter tests, accessibility checks for key flows, and end-to-end tests for public discovery and guest-access journeys.
- **NFR-U1-17:** Client API adapters shall isolate service contract mapping from presentation components.

## Observability

- **NFR-U1-18:** The first release shall provide developer-facing console diagnostics for client failures without recording personally identifiable information or secrets. Production client telemetry is explicitly deferred.

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
