# U1 NFR Design Patterns

## Failure Recovery Pattern

- Use explicit retry actions in contextual feedback for user-visible failures.
- Automatically retry only safe idempotent reads, with a small bounded attempt count and no retry for booking, payment, cancellation, or other write operations.
- Keep valid form/search input during expected failures and return the user to an actionable state.
- Render a generic fallback for unexpected client rendering failures; production telemetry is deferred by approved NFR-U1-18.

## Performance Pattern

- Split public, guest, and staff-shell routes so non-active routes are not required for the first interaction.
- Prioritize above-the-fold promotion and booking controls; defer non-critical media and secondary route code.
- Use responsive image sources and lazy loading for off-screen media.
- Treat static hotel content/assets as cacheable and let backend metadata control freshness for availability, quotes, reservations, and payment state.

## Security Pattern

- Use backend-managed secure HttpOnly cookie sessions; frontend retrieves actor context through authenticated service calls.
- Render untrusted text through framework escaping and prohibit unsafe HTML rendering unless a future explicitly reviewed sanitization path is added.
- Apply a restrictive content security policy through deployment configuration; allow only required application, style, image, and service origins.
- Keep secrets, payment credentials, and raw card data out of client code, browser storage, and logs.
- Treat client route guards as a UX pattern; backend service authorization remains mandatory.

## Accessibility and Compatibility Pattern

- Build components with semantic elements first, then add ARIA only where semantics are insufficient.
- Use common status/feedback primitives that announce loading, validation, empty, and failure states.
- Test current and previous evergreen browser versions through the approved automated test layers.
- Retain focus and provide clear navigation after form submissions, error states, and route changes.

## Observability Pattern

- Use console diagnostics during local development and development troubleshooting only.
- Redact or avoid personal data, session values, credentials, and payment values in diagnostics.
- Production telemetry, correlation, and performance analytics are deferred; their omission is a known release limitation.
