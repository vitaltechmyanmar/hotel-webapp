# Units of Work

## Greenfield Code Organization

Application code remains at the workspace root, never in `aidlc-docs/`.

```text
frontend/                 responsive public and staff web application
backend/
  services/
    identity-access/
    catalog-inventory/
    booking/
    payment-notification/
    hotel-operations/
    reporting-audit/
  docs/                   backend-owned API contract documentation
```

The `frontend` client maintains adapters to documented backend service contracts. Backend services own and publish their contracts; no shared source contract package is used.

## Unit U1: Client Foundation and Public Experience

- **Responsibilities:** Set up the frontend, accessible design system, public content, room discovery, availability/quote interaction, account screens, booking journey screens, confirmation, guest reservation views, and shared client API adapters.
- **Primary stories:** US-01, US-02.
- **Supporting story surfaces:** US-03 to US-10 as client views; US-11 to US-16 as staff UI surfaces where relevant.
- **Primary code location:** `frontend/`.
- **Dependencies:** Backend contract documentation; can begin with static UI and contract adapters in parallel with U2/U3.

## Unit U2: Identity and Access Service

- **Responsibilities:** Guest registration/sign-in, staff authentication, roles, permissions, actor context, and authorization decisions.
- **Primary stories:** US-03, US-11.
- **Primary code location:** `backend/services/identity-access/`.
- **Dependencies:** None; foundational backend unit.

## Unit U3: Catalog and Inventory Service

- **Responsibilities:** Room types, physical rooms, amenities, capacity, operational status, maintenance/out-of-service information, and public inventory facts.
- **Primary stories:** US-12.
- **Primary code location:** `backend/services/catalog-inventory/`.
- **Dependencies:** U2 for staff authorization; exposes availability inputs to U4.

## Unit U4: Booking Service

- **Responsibilities:** Availability evaluation, quotes, rate plans, cancellation/refund policy eligibility, reservation lifecycle, and physical-room allocation.
- **Primary stories:** US-04, US-05, US-06, US-07, US-13.
- **Primary code location:** `backend/services/booking/`.
- **Dependencies:** U2 for identity, U3 for inventory; integrates with U5 for payment/notification outcomes.

## Unit U5: Payment and Notification Service

- **Responsibilities:** Provider-agnostic payment initiation/outcomes, payment records, refunds, booking confirmation delivery, and email delivery records.
- **Primary stories:** US-08, US-09, US-10.
- **Primary code location:** `backend/services/payment-notification/`.
- **Dependencies:** U4 for reservation references/terms; provider configuration; emits audit/report data to U7.

## Unit U6: Hotel Operations Service and Staff Experience

- **Responsibilities:** Admin, front-desk, housekeeping, and finance operational routes; authorized room, reservation, customer, pricing, policy, payment, and availability management views/commands.
- **Primary stories:** US-14, US-15.
- **Primary code locations:** `backend/services/hotel-operations/` and staff routes in `frontend/`.
- **Dependencies:** U2, U3, U4, and U5.

## Unit U7: Reporting, Audit, Quality, and Deployment Readiness

- **Responsibilities:** Audit event history, operational and financial report projections, health/telemetry integration points, backup/restore approach, container/deployment artifacts, and cross-unit quality validation.
- **Primary stories:** US-16.
- **Primary code location:** `backend/services/reporting-audit/` plus root-level deployment/configuration artifacts.
- **Dependencies:** U2 to U6; consumes material event/read contracts.

## Unit Boundary Validation

- Each story has one primary unit; UI support needed by a backend story is recorded as a supporting surface rather than a second primary assignment.
- U4 owns reservation state and allocation, U5 owns payment/delivery state, and U7 owns reporting/audit projections.
- U1 and U2/U3 can start in parallel; U4 is the core dependency gate; U5/U6/U7 follow required contract stability.
