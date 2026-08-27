# Application Components

## Revised Architecture Boundary

The first release uses a `frontend` and `backend` monorepo. `frontend` contains one responsive web application with public and role-protected staff routes. `backend` contains independently deployable domain services. Booking, payment, and reporting are deployed as separate services; other service boundaries are explicit to support independent deployment as required.

## Frontend Components

| Component | Responsibility | Consumers |
| --- | --- | --- |
| Public Experience | Marketing content, room discovery, availability search, booking, confirmation, and guest self-service routes. | Guests |
| Admin Experience | Role-aware operational routes for inventory, pricing, reservations, customers, payments, reports, and audit views. | Hotel staff |
| Design System | Shared responsive, accessible layouts, navigation, forms, tables, feedback, and visual primitives. | All frontend routes |
| Client API Layer | Maintains documented backend service contracts and client adapters; it does not duplicate backend business rules. | Frontend modules |
| Client Session Manager | Maintains authenticated guest/staff context and route guards. | Protected frontend routes |

## Backend Service Components

| Service | Responsibility | Owned data | Key dependencies |
| --- | --- | --- | --- |
| Identity and Access Service | Registration, authentication, staff roles, permissions, and actor context. | Users, roles, permissions, sessions. | All protected callers; audit events. |
| Catalog and Inventory Service | Room types, physical rooms, amenities, capacity, operational status, and maintenance windows. | Room types, rooms, room status. | Booking and operations services. |
| Booking Service | Availability evaluation, quotes, rate plans, policies, reservation lifecycle, and physical-room allocation. | Rate plans, policy definitions, quotes, reservations, assigned rooms. | Identity; catalog/inventory; payment; notification. |
| Payment and Notification Service | Payment sessions, provider outcomes, refunds, confirmation delivery, and delivery records. | Payment attempts, gateway references, refunds, delivery metadata. | Payment-provider and email-provider adapters; booking service. |
| Hotel Operations Service | Role-authorized staff operations for rooms, customers, bookings, pricing, and policy administration. | Operational commands and changes. | Identity; catalog; booking; payment/notification. |
| Reporting and Audit Service | Role-filtered operational/financial reports and immutable audit records. | Audit events, report projections. | Read access or subscribed events from all services. |

## Platform Components

| Component | Responsibility |
| --- | --- |
| Service Gateway | Routes frontend traffic to the appropriate backend service and applies consistent transport concerns. |
| Relational Persistence | Provides transaction-capable storage; each service owns its schema or data boundary. |
| Payment Provider Adapter | Implements a provider-agnostic payment port using configured test/live credentials. |
| Email Provider Adapter | Implements a provider-agnostic email port. |
| Configuration and Telemetry | Supplies externally configured values, structured logs, metrics, error reporting, and health signals. |

## Responsibility Rules

- Frontend code owns presentation and documented service calls; it never decides authorization, room allocation, price, or payment finalization.
- Each backend service owns its state and business decisions; other services use documented contracts rather than direct database access.
- Booking owns reservation confirmation and allocation; payment outcomes are supplied by Payment and Notification Service.
- Reporting/Audit remains independent from transactional write ownership and consumes authorized read models or published events.
- Detailed state, validation, and consistency rules are deferred to Functional and NFR Design.
