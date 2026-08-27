# Unit of Work Generation Plan

## Objective

Decompose the approved web-client and backend API design into manageable, dependency-aware development units. Units will group user stories by business capability while preserving the independently deployable client/API boundary and modular backend ownership.

## Proposed Unit Candidates

1. Client Foundation and Public Experience
2. Identity and Access
3. Catalog, Inventory, Availability, Pricing, and Reservation Core
4. Payments, Refunds, and Notifications
5. Staff Operations Dashboard
6. Reporting, Audit, Quality, and Deployment Readiness

The final unit boundaries, ordering, code organization, and collaboration approach depend on the following decisions.

## Planning Questions

## Question 1: Business-Domain Story Grouping
How should the work units be organized?

A) Business-domain units: public experience, identity/access, booking core, payments/notifications, staff operations, and reporting/audit.

B) Technical-layer units: frontend, API routes, business services, persistence, integrations, and testing/deployment.

C) Two delivery units only: web client and backend API, with internal modules handled as tasks rather than units.

X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 2: Inter-Unit Contract Coordination
How should client/API and backend-module contracts be coordinated during implementation?

A) Define typed API and domain contracts in a shared workspace package, then evolve them with the owning backend unit.

B) Keep contracts within the backend API unit and generate or manually maintain a client API layer from its documented endpoints.

C) Allow each unit to define contracts independently and reconcile them during integration testing.

X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 3: Team and Dependency Execution Model
What implementation coordination model should the unit plan assume?

A) Sequential critical path: foundation and identity first, booking core next, then payments, operations, and reporting.

B) Parallel tracks: client/public experience and backend foundation begin together; dependent units start only after their required contracts are stable.

C) Fully parallel units with integration deferred until the final build-and-test stage.

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 4: Greenfield Code Organization
Which repository structure should be used for the multi-unit application?

A) One monorepo: `apps/web` for the responsive client, `apps/api` for the backend API, and `packages/contracts` for shared API/domain contracts.

B) One monorepo: `frontend` and `backend` top-level applications with no shared package; contracts are duplicated deliberately.

C) Separate repositories for web client, backend API, and shared contracts.

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 5: Future Scaling Boundary
How should the unit plan treat future service extraction?

A) Keep backend units as modules in one API service for this release, with explicit boundaries that permit future extraction.

B) Deploy booking, payment, and reporting units as independent services in the first release.

C) Treat all backend functionality as one unrestricted module without future extraction boundaries.

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Execution Checklist

### Planning

- [x] Review approved requirements, user stories, application design, and execution plan.
- [x] Identify proposed business-domain units and dependency risks.
- [x] Create decomposition questions covering story grouping, dependencies, team alignment, technical deployment, business domains, and code organization.
- [x] Validate answers, resolve all ambiguity, and obtain approval for this plan.

### Generation

- [x] Generate `aidlc-docs/inception/application-design/unit-of-work.md` with definitions, responsibilities, and greenfield code organization.
- [x] Generate `aidlc-docs/inception/application-design/unit-of-work-dependency.md` with dependency matrix and execution strategy.
- [x] Generate `aidlc-docs/inception/application-design/unit-of-work-story-map.md` mapping every story to one primary unit.
- [x] Validate unit boundaries, dependencies, and complete story assignment.
- [x] Present generated units for explicit approval.

## Mandatory Artifact Commitments

- [x] Generate unit-of-work.md with unit definitions and responsibilities.
- [x] Generate unit-of-work-dependency.md with dependency matrix.
- [x] Generate unit-of-work-story-map.md mapping stories to units.
- [x] Document greenfield code organization strategy in unit-of-work.md.
- [x] Validate unit boundaries and dependencies.
- [x] Ensure all stories are assigned to units.

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
## Required Clarifications

### Contradiction 1: Shared Contract Package vs. No Shared Package

Question 2 selected a shared workspace contracts package, while Question 4 selected a structure that deliberately contains no shared package and duplicates contracts. These cannot both be the implementation strategy.

## Question 6: Contract and Repository Structure
Which decision should govern contract ownership?

A) Use one monorepo with `apps/web`, `apps/api`, and `packages/contracts`; this preserves the shared-contract approach selected in Question 2.

B) Use top-level `frontend` and `backend` applications with backend-owned documented contracts and a maintained client API layer; this replaces the Question 2 shared-package choice.

C) Use separate repositories for web client, API, and contracts; this replaces both Question 2 and Question 4 choices.

X) Other (please describe after [Answer]: tag below)

[Answer]: B

### Contradiction 2: Single Backend API vs. First-Release Microservices

The approved application design specifies a backend API service with modular domain boundaries. Question 5 selected independent booking, payment, and reporting services in the first release, which would materially change that design and increase coordination complexity.

## Question 7: Backend Deployment Boundary
Which first-release backend model should be used?

A) Preserve one backend API service with explicit domain modules and future extraction boundaries; this replaces the Question 5 microservices choice.

B) Revise the application design to deploy booking, payment, and reporting as independent backend services in the first release.

C) Keep one backend API service, but deploy the payment-provider adapter separately; all other domains remain internal modules.

X) Other (please describe after [Answer]: tag below)

[Answer]: B
