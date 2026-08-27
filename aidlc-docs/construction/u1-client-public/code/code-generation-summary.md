# U1 Client Foundation and Public Experience — Code Generation Summary

## Delivered modules

- Accessible Vite/React entry point, application shell, skip link, navigation, responsive token styling, status feedback, dialog, render fallback, and not-found screen.
- US-01 public hotel experience: promotion hero, hotel highlights, room teasers, local replaceable SVG room media, and availability calls to action.
- US-02 room discovery: fixture-adapter catalog loading, public-sale eligibility filtering, capacity filter, room cards, and details dialog. Pricing and availability remain display-only backend facts.
- Supporting availability, identity/session, booking, reservation, payment-placeholder, and staff-shell-only routes. The client uses typed fixtures and adapter contracts; it contains no backend, database, cloud, payment-provider, or secret implementation.
- Lazy route composition, safe intended-destination handling, cookie-session UX boundary, redacted development diagnostics, freshness policy, bounded idempotent-read retry, and explicit-only write resubmission.

## Story and contract boundaries

US-01 and US-02 are implemented by U1. US-03 through US-16 receive UI surfaces only. Identity, Catalog, Booking, Payment, Operations, and Reporting adapters remain the replacement boundaries for backend-owned documented contracts. U1 does not calculate price, inventory, allocation, authorization, payment, refund, or cancellation eligibility.

## Testing and delivery artifacts

Unit/component and adapter tests are under `frontend/src/`; Playwright plus Axe coverage is under `frontend/e2e/`. Run `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run test:accessibility`, `npm run test:e2e`, and `npm run build` from `frontend/`.

Provider-neutral static-site guidance is in `frontend/deployment/`, with a public-only `.env.example`. Production deployment, API origins, CORS allowlists, payment-provider origins, TLS/CDN/WAF configuration, and secret management are deliberately deferred and require explicit follow-on approval.

## Validation status

- Passed: `npm run lint` (0 errors; 5 Fast Refresh-only warnings), `npm run typecheck`, `npm run test -- --maxWorkers=1` (6 files, 11 tests), `npm run test:coverage -- --maxWorkers=1` (6 files, 11 tests; 78.31% statements), and `npm run build`.
- Not run: `npm run test:accessibility` and `npm run test:e2e`. Playwright browser discovery failed because the local `ms-playwright` browser directory is unavailable (`ENOENT` for `.links`); the scripts were intentionally not run without an installed browser.
- Static-output scan passed: no browser storage, placeholder API/payment origins, bearer values, or common payment-key patterns were found in `frontend/dist/`.
