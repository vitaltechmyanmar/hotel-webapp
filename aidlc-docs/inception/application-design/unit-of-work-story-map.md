# Unit of Work Story Map

| Story | Primary unit | Supporting units | Rationale |
| --- | --- | --- | --- |
| US-01 Present the Hotel and Its Offers | U1 Client/Public | U3 Catalog/Inventory | Public content and presentation belong to the frontend; inventory supplies configured room facts. |
| US-02 Discover Room Choices | U1 Client/Public | U3 Catalog/Inventory | Frontend renders room discovery using catalog data. |
| US-03 Create and Use a Guest Account | U2 Identity/Access | U1 Client/Public | Identity owns account/session behavior; frontend provides screens. |
| US-04 Manage My Reservations | U4 Booking | U1 Client/Public, U5 Payment/Notification | Booking owns reservation access/cancellation terms; client shows them; payment exposes history/refunds. |
| US-05 Search Accurate Availability | U4 Booking | U1 Client/Public, U3 Catalog/Inventory | Booking owns availability evaluation; inventory owns room facts; client displays results. |
| US-06 Choose a Rate Plan and Review Booking Terms | U4 Booking | U1 Client/Public | Booking owns quotes/rate terms; client presents selection. |
| US-07 Create a Conflict-Free Reservation | U4 Booking | U2 Identity/Access, U3 Catalog/Inventory, U5 Payment/Notification | Booking owns allocation/lifecycle and relies on identity, inventory, and payment outcome contracts. |
| US-08 Pay for a Booking Online | U5 Payment/Notification | U1 Client/Public, U4 Booking | Payment service owns gateway state; booking supplies reservation context; client hosts flow. |
| US-09 Receive Booking Confirmation | U5 Payment/Notification | U1 Client/Public, U4 Booking | Payment/notification owns delivery; booking supplies confirmed reservation; client shows record. |
| US-10 Process Cancellations and Refunds | U4 Booking | U5 Payment/Notification, U7 Reporting/Audit | Booking owns eligibility; payment owns refund execution; reporting/audit records outcomes. |
| US-11 Access the Correct Staff Workspace | U2 Identity/Access | U1 Client/Public, U6 Hotel Operations | Identity owns permissions; frontend routes and operations enforce them. |
| US-12 Manage Rooms, Room Types, and Operational Status | U3 Catalog/Inventory | U6 Hotel Operations, U1 Client/Public | Catalog owns inventory; operations and frontend expose authorized management. |
| US-13 Configure Pricing and Booking Policies | U4 Booking | U6 Hotel Operations, U7 Reporting/Audit | Booking owns rates/policies; operations provides administration; audit captures changes. |
| US-14 Operate Reservations and Customer Records | U6 Hotel Operations | U2, U3, U4, U5, U1 | Operations composes authorized staff workflows across service owners. |
| US-15 Coordinate Room Readiness | U6 Hotel Operations | U2, U3, U1 | Operations supplies workflow; catalog owns room status; client renders it. |
| US-16 Review Operations, Finance, and Audit Reports | U7 Reporting/Audit | U1, U2, U3, U4, U5, U6 | Reporting/audit owns projections and role-filtered reports; frontend renders views. |

## Coverage Check

- **Total stories:** 16
- **Stories assigned:** 16
- **Unassigned stories:** 0
- **Units with primary stories:** U1 through U7

Every story has one primary owner. Supporting units identify necessary contracts or user-interface surfaces without diluting primary responsibility.
