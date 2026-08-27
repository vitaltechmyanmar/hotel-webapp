# Unit of Work Dependencies

## Dependency Diagram

```mermaid
flowchart TD
    U1["U1 Client public experience"]
    U2["U2 Identity access"]
    U3["U3 Catalog inventory"]
    U4["U4 Booking"]
    U5["U5 Payment notification"]
    U6["U6 Hotel operations"]
    U7["U7 Reporting audit"]
    U2 --> U4
    U3 --> U4
    U4 --> U5
    U2 --> U6
    U3 --> U6
    U4 --> U6
    U5 --> U6
    U2 --> U7
    U3 --> U7
    U4 --> U7
    U5 --> U7
    U6 --> U7
    U1 -.-> U2
    U1 -.-> U3
    U1 -.-> U4
    U1 -.-> U5
    U1 -.-> U6
    U1 -.-> U7
```

### Text Alternative

U1 can begin with static UI and documented contract adapters. U2 and U3 are parallel foundations. U4 depends on U2 and U3. U5 depends on U4. U6 depends on U2 through U5. U7 depends on all prior backend units and consumes their reporting/audit data. The frontend integrates progressively with each stabilized service contract.

## Dependency Matrix

| Unit | Hard dependencies | Can parallelize with | Blocks |
| --- | --- | --- | --- |
| U1 Client/Public | Documented service contracts as they stabilize | U2, U3 initially | No backend unit; provides client integration surface. |
| U2 Identity/Access | None | U1, U3 | U4, U6, U7. |
| U3 Catalog/Inventory | U2 for staff authorization | U1, U2 | U4, U6, U7. |
| U4 Booking | U2, U3 | U1 client work | U5, U6, U7. |
| U5 Payment/Notification | U4 | U1 client integration preparation | U6, U7. |
| U6 Hotel Operations | U2, U3, U4, U5 | U1 integration work | U7. |
| U7 Reporting/Audit | U2, U3, U4, U5, U6 | Final U1 report screens after read contracts | Final cross-unit test/reporting readiness. |

## Execution Strategy

1. Begin U1 frontend foundation, U2 identity, and U3 catalog/inventory in parallel.
2. Stabilize backend-owned contract documentation for U2/U3 before U4 consumes them.
3. Complete U4 booking as the critical path.
4. Implement U5 and integrate payment/notification outcomes with U4.
5. Implement U6 staff operations against stable U2-U5 contracts.
6. Implement U7 reporting/audit/quality and execute cross-unit validation.

## Coordination Rules

- The service owner publishes and changes its documented API contract.
- Client adapters are updated deliberately when the backend contract changes.
- No unit accesses another unit’s persistence directly.
- Contract-breaking changes require coordinated dependent-unit updates and integration tests.
- Mermaid node identifiers are alphanumeric; a text alternative accompanies the diagram.
