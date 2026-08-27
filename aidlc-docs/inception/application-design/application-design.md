# Hotel Booking Application Design

## Revised Design Decisions

- **Repository:** one monorepo with `frontend` and `backend` top-level applications; backend contracts are owned and documented by each service.
- **Frontend:** one responsive web client with public and role-protected staff routes, a maintained client API layer, and a shared design system.
- **Backend:** independently deployable services for Identity/Access, Catalog/Inventory, Booking, Payment/Notification, Hotel Operations, and Reporting/Audit.
- **Mandatory first-release separations:** Booking, Payment/Notification, and Reporting/Audit are independent services.
- **Integrations:** payment and email use provider-agnostic ports/adapters selected by runtime configuration.
- **Data:** service-owned data boundaries with no direct cross-service database access.

## Architecture Revision Record

The original application-design approval selected a single backend API with modular boundaries. During Units Generation, the user explicitly selected independent first-release booking, payment, and reporting services. This document and the related component, service, and dependency artifacts are revised to reflect that approved decision.

## Capability Responsibilities

| Capability | Owner |
| --- | --- |
| Public site and role-aware dashboard UI | Frontend application |
| Identity, roles, permissions | Identity and Access Service |
| Rooms and operational availability | Catalog and Inventory Service |
| Availability, quotes, policies, reservations, allocation | Booking Service |
| Payment, refunds, confirmation delivery | Payment and Notification Service |
| Staff operation composition | Hotel Operations Service |
| Reports and audit history | Reporting and Audit Service |

## Deferred Detail

Exact service transports, API definitions, schemas, event delivery, transaction/outbox patterns, retry rules, framework choices, database instances, deployment services, and test tooling remain for unit Functional/NFR/Infrastructure Design.
