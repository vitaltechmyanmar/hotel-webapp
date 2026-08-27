# Hotel Booking Application Personas

## P-01: Leisure or Business Guest

- **Goals:** Discover a suitable room, understand hotel value and policies, complete a trusted booking, receive confirmation, and manage a future stay.
- **Context:** Uses a phone or desktop, may compare dates and rates, expects transparent pricing and a straightforward payment journey.
- **Needs:** Clear room information, accurate availability, accessible interactions, secure account access, confirmation, and self-service cancellation where allowed.
- **Mapped story areas:** Public marketing, room discovery, guest accounts, availability, booking, payments, confirmation, reservation management.

## P-02: Hotel Administrator

- **Goals:** Keep hotel inventory, prices, policies, staff access, and operational data correct; maintain an auditable source of truth.
- **Context:** Configures the hotel and resolves exceptions across every operating area.
- **Needs:** Full administration, role management, room and rate configuration, policy controls, visibility into reservation/payment activity, and reports.
- **Mapped story areas:** Access control, rooms and room types, inventory, rate plans, policies, reservations, customers, payments, reporting, audit history.

## P-03: Front-Desk Agent

- **Goals:** Serve arriving and departing guests efficiently, resolve reservation questions, and manage operational booking changes.
- **Context:** Works during guest-facing operations and needs accurate, timely reservation and payment information.
- **Needs:** Quick reservation and guest lookup, visibility of assigned rooms and payment status, authorized booking updates, and clear policy outcomes.
- **Mapped story areas:** Staff access, reservations, customers, room assignment, payments, cancellations, operational reporting.

## P-04: Housekeeping Coordinator

- **Goals:** Prepare the right rooms for guest stays and communicate when a room cannot be sold.
- **Context:** Uses operational room data to coordinate cleaning, maintenance, and availability.
- **Needs:** Read access to room occupancy and status, the ability to update permitted room readiness or issue status, and a clear maintenance/out-of-service view.
- **Mapped story areas:** Staff access, physical-room status, maintenance windows, availability visibility.

## P-05: Finance Staff Member

- **Goals:** Reconcile payments and refunds and provide reliable financial information to hotel management.
- **Context:** Reviews payment records and exceptions without needing unrestricted hotel configuration access.
- **Needs:** Payment and refund history, gateway references, financial reports, and auditable access to relevant reservation context.
- **Mapped story areas:** Staff access, payments, refunds, reporting, audit history.

## Persona-to-Feature Map

| Feature area | Primary personas | Supporting personas |
| --- | --- | --- |
| Marketing and room discovery | P-01 | P-02 |
| Guest identity and bookings | P-01 | P-03, P-02 |
| Physical-room inventory | P-02 | P-03, P-04 |
| Pricing and policies | P-02 | P-03, P-01 |
| Payments and refunds | P-01, P-05 | P-03, P-02 |
| Operational reservations | P-03 | P-02, P-04 |
| Reporting and audit records | P-02, P-05 | P-03 |

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
