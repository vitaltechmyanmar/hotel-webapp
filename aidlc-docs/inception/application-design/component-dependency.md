# Component Dependencies and Communication

## Dependency Diagram

```mermaid
flowchart LR
    Client["Responsive web client"]
    Gateway["Service gateway"]
    Identity["Identity access service"]
    Catalog["Catalog inventory service"]
    Booking["Booking service"]
    Payment["Payment notification service"]
    Operations["Hotel operations service"]
    Reporting["Reporting audit service"]
    PayProvider["Payment provider"]
    MailProvider["Email provider"]
    Client --> Gateway
    Gateway --> Identity
    Gateway --> Catalog
    Gateway --> Booking
    Gateway --> Payment
    Gateway --> Operations
    Gateway --> Reporting
    Booking --> Identity
    Booking --> Catalog
    Booking --> Payment
    Operations --> Identity
    Operations --> Catalog
    Operations --> Booking
    Operations --> Payment
    Payment --> PayProvider
    Payment --> MailProvider
    Identity --> Reporting
    Catalog --> Reporting
    Booking --> Reporting
    Payment --> Reporting
    Operations --> Reporting
```

### Text Alternative

The responsive frontend reaches backend services through a service gateway. Booking depends on identity/access, catalog/inventory, and payment/notification services. Hotel operations composes authorized calls to identity, catalog, booking, and payment/notification services. Payment/notification calls external payment and email providers. All domain services provide auditable material events or authorized read data to reporting/audit; no service accesses another service’s persistence directly.

## Dependency Matrix

| Consumer | Provider | Purpose | Coupling rule |
| --- | --- | --- | --- |
| Frontend | All backend services through gateway | Public, guest, and staff API calls. | Maintained client API layer follows backend-owned contracts. |
| Booking | Identity and Access | Guest identity and access context. | Contract call only. |
| Booking | Catalog and Inventory | Physical room eligibility and status. | Contract call only. |
| Booking | Payment and Notification | Payment initiation/outcomes and confirmation. | Contract call only. |
| Hotel Operations | Identity, Catalog, Booking, Payment | Authorized staff operations. | Contract calls; no cross-service writes. |
| All transactional services | Reporting and Audit | Material audit events and report data. | Event/read contract; reporting owns its projections. |

## Data Ownership

| Data set | Owner |
| --- | --- |
| Users, roles, sessions | Identity and Access Service |
| Room types, physical rooms, status | Catalog and Inventory Service |
| Quotes, rate plans, policies, reservations, allocations | Booking Service |
| Payments, gateway references, refunds, deliveries | Payment and Notification Service |
| Audit events and report projections | Reporting and Audit Service |

## Communication Constraints

- Contracts are authored and versioned by the backend service that owns the capability.
- Frontend integration adapts to documented contracts rather than sharing a source package.
- Inter-service consistency and delivery mechanisms are specified during NFR and Infrastructure Design.
- The diagram uses validated alphanumeric Mermaid node IDs and has a text alternative.
