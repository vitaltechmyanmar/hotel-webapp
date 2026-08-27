# U1 Business Rules

## Content and Brand Rules

- U1 uses curated fictional hotel copy and replaceable image placeholders for the first release.
- Public content must remain separated from view composition so future configuration or content replacement does not require component restructuring.
- Promotions/offers receive primary placement on the home page; rooms and availability remain reachable through visible calls to action and navigation.

## Discovery and Form Rules

- Arrival date is required and cannot be before the current hotel-local date.
- Departure date is required and must be after arrival date.
- Guest count must be a positive whole number within backend-provided/defined hotel limits.
- Submitted availability values are preserved after expected responses so guests can adjust their search without re-entering valid data.
- A room/rate option cannot be treated as confirmed by the client until Booking/Payment returns its authoritative outcome.

## Route and Session Rules

- Public routes are available without authentication.
- Guest booking completion and reservation-management routes require a guest session; the client redirects unauthenticated users to sign-in/registration while preserving the intended destination where possible.
- Staff route boundaries require a staff actor and matching role claim before rendering protected route content.
- U1 supplies a staff shell and skeleton boundaries only; operational forms/tables/actions are introduced by U6.

## Accessibility and Responsive Rules

- Interactive controls require stable names, visible keyboard focus, and keyboard operation.
- Form validation feedback must be associated with its input and available to assistive technology.
- Status changes such as loading, empty results, and expected errors must not rely on color alone.
- Mobile layouts must preserve primary promotion, discovery, and booking calls to action without horizontal scrolling.

## API Integration Rules

- Client API adapters map documented backend responses into display view models and known workflow outcomes.
- Client code must not duplicate backend authorization, policy, allocation, price, payment, or refund logic.
- Backend-owned contracts are the source of truth; client adapters are updated when a service contract changes.
