# Service and Orchestration Design

## Deployment Model

The frontend and each backend service are independently deployable. The first release explicitly separates Booking, Payment and Notification, and Reporting and Audit services. Service contracts are backend-owned and documented for the maintained frontend client API layer.

## Service Contracts

| Service | Exposes | Coordinates | Contract direction |
| --- | --- | --- | --- |
| Identity and Access | Guest/staff authentication and authorization operations. | Actor context and permission decisions. | All protected services consume identity claims/authorization outcomes. |
| Catalog and Inventory | Public room detail and authorized inventory/status management. | Room type and physical-room facts. | Booking and Operations consume catalog/inventory APIs. |
| Booking | Availability, quotes, rate plans, reservations, cancellation eligibility, and reservation lookup. | Allocation, policy, and reservation state. | Frontend and Operations call it; Payment/Notification returns normalized outcomes. |
| Payment and Notification | Payment initiation, provider outcomes, refunds, confirmation delivery. | External provider adapters. | Booking requests payment/confirmation; Finance and Reporting query outcomes. |
| Hotel Operations | Staff-oriented commands and aggregate views. | Identity, Catalog, Booking, Payment/Notification. | Admin Experience calls it; it composes authorized operations. |
| Reporting and Audit | Operational/financial reports and audit queries. | Event/read-model aggregation. | Staff reports consume it; all services append material audit events. |

## Key Flows

### Booking Flow

1. Frontend obtains availability and a quote from Booking Service.
2. Booking Service validates inventory through Catalog and Inventory Service and guest identity through Identity and Access Service.
3. Booking Service creates a pending reservation and requests payment from Payment and Notification Service.
4. Payment and Notification Service normalizes the provider outcome and returns it to Booking Service.
5. Booking Service confirms allocation after a successful required payment outcome.
6. Payment and Notification Service sends confirmation; Reporting and Audit Service records events and updates projections.

### Cancellation and Refund Flow

1. Booking Service evaluates stored reservation terms and cancellation eligibility.
2. Payment and Notification Service processes eligible refunds through its provider adapter.
3. Booking, Payment and Notification, and Reporting and Audit record resulting state and audit events.

### Staff Operations Flow

1. Admin Experience authenticates the staff actor.
2. Hotel Operations Service authorizes the request and delegates to the owning service.
3. The owning service completes the command and emits or records a material audit event.
4. Reporting and Audit Service exposes role-appropriate reporting information.

## Coordination Rules

- Provider-specific formats stay within Payment and Notification adapters.
- Cross-service calls use documented backend-owned contracts; services do not access each other’s persistence directly.
- Booking is the authority for reservation state; Payment and Notification is the authority for payment/refund and delivery state.
- Failure handling, retry policy, transaction/outbox patterns, and event transport remain NFR/Infrastructure Design decisions.
