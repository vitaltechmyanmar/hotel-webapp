# Code Generation Plan: U1 Client Foundation and Public Experience

## Status and Authority

This document is the single source of truth for U1 code generation. No U1 application code, dependency installation, or deployment configuration will be created until this complete plan receives explicit approval. Once approved, every completed step is marked in this document in the same interaction as its implementation.

## Unit Context

| Item | Decision |
| --- | --- |
| Unit | U1 Client Foundation and Public Experience |
| Application code location | `frontend/` at the workspace root; never in `aidlc-docs/` |
| Project type | Greenfield frontend in a frontend/backend monorepo |
| Primary stories | US-01 Present the Hotel and Its Offers; US-02 Discover Room Choices |
| Supporting surfaces | US-03 through US-10 guest/booking surfaces; US-11 through US-16 role-aware staff-shell surfaces only |
| Business boundaries | Client renders UI, validates input format, maps API contracts, and manages route UX. Backend services own identity, authorization, inventory, availability, prices, reservations, payments, refunds, notifications, operations, and reporting. |
| Upstream contract dependencies | U2 Identity and Access, U3 Catalog and Inventory, U4 Booking, U5 Payment and Notification, U6 Hotel Operations, U7 Reporting and Audit. U1 initially uses typed local fixtures and adapter interfaces until the owning service publishes a documented contract. |
| Database ownership | None. U1 has no database, no cross-service data access, and no client-side secret persistence. |
| Deployment boundary | Provider-neutral static SPA delivered through static hosting and CDN/WAF; actual cloud provisioning is deferred. |

## Approved Implementation Choices

These choices make the previously deferred implementation details executable. They are part of this plan and subject to its approval.

### Toolchain and Exact Dependency Pins

| Category | Package or tool | Exact version |
| --- | --- | --- |
| Runtime | Node.js | `24.18.0` |
| Package manager | npm | `12.0.2` |
| Runtime dependency | `react` | `19.2.8` |
| Runtime dependency | `react-dom` | `19.2.8` |
| Runtime dependency | `react-router-dom` | `7.18.2` |
| Build dependency | `vite` | `8.2.2` |
| Build dependency | `@vitejs/plugin-react` | `6.1.0` |
| Type dependency | `typescript` | `6.0.3` |
| Type dependency | `@types/react` | `19.2.18` |
| Type dependency | `@types/react-dom` | `19.2.5` |
| Type dependency | `@types/node` | `26.4.0` |
| Unit/component test | `vitest` | `4.1.11` |
| Unit/component test | `jsdom` | `30.0.1` |
| Unit/component test | `@testing-library/react` | `16.3.2` |
| Unit/component test | `@testing-library/jest-dom` | `7.0.1` |
| Unit/component test | `@testing-library/user-event` | `14.6.6` |
| Coverage | `@vitest/coverage-v8` | `4.1.11` |
| End-to-end test | `@playwright/test` | `1.62.1` |
| Accessibility test | `@axe-core/playwright` | `4.13.0` |
| Linting | `eslint` | `10.9.1` |
| Linting | `@eslint/js` | `10.0.1` |
| Linting | `typescript-eslint` | `8.68.0` |
| Linting | `eslint-plugin-react-hooks` | `7.1.1` |
| Linting | `eslint-plugin-react-refresh` | `0.5.5` |

The project uses npm with an npm lockfile. Dependency ranges are prohibited in `package.json`. Dependency installation is a medium-risk, reversible operation because it changes the dependency tree and lockfile; it occurs only after this plan is approved.

### Route Contract

| Route | Access | U1 responsibility |
| --- | --- | --- |
| `/` | Public | Promotion-led hotel home content and discovery calls to action. |
| `/rooms` | Public | Room catalog, filters, room details, amenities, imagery, capacity, and pricing context. |
| `/availability` | Public | Date/party search form, validation, loading, empty, failure, and selectable quote results. |
| `/sign-in` | Public | Sign-in form and return-to-intended-route behavior. |
| `/register` | Public | Registration form and return-to-intended-route behavior. |
| `/booking` | Guest | Booking summary, guest details, and payment-launch placeholder. |
| `/booking/confirmation` | Guest | Booking outcome placeholder driven by a typed adapter result. |
| `/account/reservations` | Guest | Reservation list and cancellation-request surface. |
| `/account/reservations/:reservationId` | Guest | Reservation detail and cancellation-request surface. |
| `/staff/*` | Staff | Role-aware shell, navigation, protected routes, and page skeletons only. |
| `*` | Public | Accessible not-found page. |

### Contract and Payment Assumptions

- Client adapters expose typed interfaces and deterministic local fixtures. They model known outcomes but do not invent final backend HTTP endpoints or DTOs.
- Each adapter has one replacement boundary for the backend-owned documented contract. No shared source contract package is introduced.
- The payment launch component presents a disabled/explicitly labelled integration placeholder until U5 specifies the provider, payment-session handoff, return URL, and payment contract.
- Curated fictional hotel content and replaceable bundled image placeholders are used for U1. Public content updates require an application release until a later CMS capability is approved.

## Planned Generation Steps

### Step 1: Create the pinned frontend workspace and tooling

- [x] Create `frontend/` with `package.json`, `package-lock.json`, `.nvmrc`, TypeScript/Vite configuration, ESLint configuration, test configuration, and npm scripts.
- [x] Configure exact versions listed in this plan, `engines` for Node `24.18.0`, and no dependency version ranges.
- [x] Add `build`, `lint`, `test`, `test:coverage`, `test:e2e`, and single-run validation scripts.
- [x] Story traceability: foundation for US-01 and US-02; supports all U1 surfaces.

### Step 2: Create application models, configuration, API adapter boundaries, and local fixtures

- [x] Create `frontend/src/domain/` types for public content, room discovery, availability input/results, session actor, reservations, feedback, and asynchronous view state.
- [x] Create `frontend/src/config/` for validated public, non-secret environment configuration; do not store tokens, payment secrets, or cookie values.
- [x] Create `frontend/src/api/` interfaces and implementations for `IdentityClient`, `CatalogClient`, `BookingClient`, `PaymentClient`, `OperationsClient`, and `ReportingClient`.
- [x] Create deterministic fixture-backed adapters under `frontend/src/api/fixtures/` and isolated mapping/error helpers, ready to be replaced by backend-owned contracts.
- [x] Story traceability: US-01, US-02; supports US-03 through US-16 without moving business authority into the client.

### Step 3: Create the accessible application shell and responsive design system

- [x] Create `frontend/src/components/layout/` for `AppShell`, `Header`, `Footer`, skip link, navigation, and page landmarks.
- [x] Create `frontend/src/components/ui/` for buttons, fields, cards, feedback regions, loading states, empty states, dialogs, and not-found content.
- [x] Create token-driven responsive styling in `frontend/src/styles/` with visible focus, non-color status cues, mobile/tablet/desktop layouts, and no pointer-only control.
- [x] Add stable `data-testid` attributes to all interactive elements using the `{component}-{element-role}` convention.
- [x] Story traceability: US-01 and US-02 acceptance criteria for responsive, keyboard-accessible, brand-consistent content.

### Step 4: Implement public hotel and promotion content for US-01

- [x] Create `frontend/src/features/public/` components for `PromotionHero`, `HotelHighlights`, `RoomTeaser`, policy/content sections, and accessible calls to action.
- [x] Use curated fictional content and replaceable local image assets in `frontend/src/assets/` or `frontend/public/`.
- [x] Ensure heading order, landmark navigation, keyboard access, responsive imagery, and meaningful alternative text.
- [x] Story traceability: US-01.

### Step 5: Implement room discovery for US-02

- [x] Create `frontend/src/features/rooms/` components for `RoomCatalogPage`, `RoomFilter`, `RoomCard`, and `RoomDetailPanel`.
- [x] Obtain room view models only through `CatalogClient`; display description, amenities, imagery, capacity, and pricing context without calculating availability or pricing.
- [x] Hide fixture entries flagged as not public-sale eligible and provide accessible empty/filter feedback.
- [x] Story traceability: US-02.

### Step 6: Implement availability and quote interaction surfaces

- [x] Create `frontend/src/features/availability/` components for `AvailabilitySearchForm`, `SearchResults`, `RateOptionCard`, and retry-aware contextual feedback.
- [x] Validate required dates, date order, guest count, and room count locally; preserve valid form data after expected failures.
- [x] Apply bounded automatic retry only to idempotent availability reads; prevent duplicate submits and require explicit user re-submission for writes.
- [x] Story traceability: supporting surfaces for US-05, US-06, and US-07; U4 retains availability, pricing, allocation, and reservation authority.

### Step 7: Implement session context, identity surfaces, and protected navigation

- [x] Create `frontend/src/features/auth/` with `SessionContextProvider`, `SignInForm`, `RegistrationForm`, `SessionRedirect`, and `ProtectedRoute`.
- [x] Use backend-managed cookie-session semantics only through `IdentityClient`; do not store authentication values in browser storage.
- [x] Preserve and safely restore intended destinations after successful sign-in or registration.
- [x] Story traceability: supporting surface for US-03; staff access UX supports US-11.

### Step 8: Implement booking, reservation, and payment-integration surfaces

- [x] Create `frontend/src/features/booking/` and `frontend/src/features/reservations/` for `BookingSummary`, `GuestDetailsForm`, `PaymentLaunchPanel`, `BookingOutcome`, `ReservationList`, `ReservationDetail`, and `CancellationRequestPanel`.
- [x] Use fixture-driven adapters and clear integration-pending messaging where U4/U5 contracts are absent; do not simulate successful payment or change reservation state locally.
- [x] Keep write retries explicit and preserve user input when safe.
- [x] Story traceability: supporting surfaces for US-04 through US-10.

### Step 9: Implement the U1 staff-shell boundary

- [x] Create `frontend/src/features/staff/` for `StaffAppShell`, `RoleNavigation`, `StaffPageSkeleton`, and allowed-role route definitions.
- [x] Display only role-appropriate navigation/skeleton content; do not implement U3, U4, U5, U6, or U7 staff workflows.
- [x] Story traceability: supporting surfaces for US-11 through US-16.

### Step 10: Compose routes, error handling, cache boundaries, and security-safe client behavior

- [x] Create the route table from the approved route contract, including lazy route modules, intended-destination redirects, and not-found behavior.
- [x] Add a generic client render-error fallback and redacted development-only diagnostic logging.
- [x] Encode safe static-host assumptions in `frontend/deployment/`: SPA fallback requirements, content-hash cache rules, HTML revalidation guidance, CSP template, CORS pairing notes, and no-secret deployment variable inventory.
- [x] Story traceability: US-01 and US-02 quality criteria; supports all U1 routes.

### Step 11: Add component and unit tests

- [x] Create Vitest and Testing Library tests beside or under `frontend/src/` for public content, room discovery, local validation, loading/empty/failure feedback, duplicate-submit prevention, session redirects, protected routes, and staff shell.
- [x] Cover U1 primary acceptance criteria for US-01 and US-02, including keyboard-accessible interactive controls and non-public-sale room omission.
- [x] Story traceability: US-01 and US-02; supports U1 NFR testability requirements.

### Step 12: Add adapter and contract-boundary tests

- [x] Test fixture adapter mappings, typed known-error outcomes, cache/freshness directives, idempotent-read retry limits, and absence of automatic write retries.
- [x] Test that U1 models backend responses without calculating pricing, inventory, authorization, payment, or cancellation eligibility.
- [x] Story traceability: US-01 and US-02; supports surfaces for US-03 through US-16.

### Step 13: Add accessibility, browser, and end-to-end test coverage

- [x] Create Playwright tests for public home, room discovery, availability validation, guest access redirect behavior, protected route UX, and staff-shell navigation.
- [x] Add automated accessibility scans for key public and guest-access flows using the pinned accessibility package.
- [x] Configure current local Chromium validation and document the required current/previous evergreen browser matrix for Build and Test.
- [x] Story traceability: US-01 and US-02 accessibility criteria; U1 NFR compatibility/accessibility requirements.

### Step 14: Add deployable static-site artifacts and developer documentation

- [x] Create `frontend/.env.example`, `frontend/deployment/README.md`, `frontend/deployment/csp-template.txt`, and `frontend/deployment/cache-policy.md` containing public-only configuration and provider-neutral deployment instructions.
- [x] Create `aidlc-docs/construction/u1-client-public/code/code-generation-summary.md` documenting created modules, story coverage, fixture/contract boundaries, test commands, deployment assumptions, and deliberate deferrals.
- [x] Do not provision cloud infrastructure, DNS, CDN/WAF, payment-provider accounts, or production secrets.
- [x] Story traceability: release readiness for US-01 and US-02.

### Step 15: Verify the generated unit against the approved plan

- [x] Run the non-watch lint, typecheck, unit/component, coverage, accessibility, end-to-end, and production build commands declared in `frontend/package.json`.
- [x] Resolve any generated-code errors before presenting completion; report any validation that cannot run with the reason.
- [x] Confirm the static output contains no secrets, payment credentials, browser-stored tokens, or mock production endpoints.
- [x] Story traceability: all U1 work in this plan.

## Expected Files and Boundaries

The generation creates application code only beneath `frontend/` and documentation only beneath `aidlc-docs/construction/u1-client-public/code/`. It does not create backend service code, database schemas, payment-provider logic, shared source-contract packages, cloud resources, or U1 operational/staff workflows outside the approved shell.

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
