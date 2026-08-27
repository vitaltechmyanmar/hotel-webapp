# Hotel Booking Application User Stories

## Story Structure

Stories use a feature-based organization, medium business-capability granularity, and Given/When/Then acceptance criteria. Each story is intended to be independently valuable, negotiable in implementation detail, estimable, and testable. Requirement references provide traceability to the approved requirements baseline.

## Epic 1: Public Hotel Experience

### US-01: Present the Hotel and Its Offers

**As a** guest, **I want** to explore the hotel, amenities, location, policies, offers, events, and local-area information **so that** I can decide whether the hotel suits my stay.

**Personas:** P-01; supported by P-02  
**Requirements:** FR-01, FR-02, NFR-01, NFR-02, NFR-03

**Acceptance Criteria**

- **Given** I visit the public site, **when** I navigate the hotel content, **then** I can access the required marketing and policy pages on mobile, tablet, and desktop layouts.
- **Given** I view a hotel page, **when** I inspect its content, **then** key hotel information and calls to action are readable, keyboard accessible, and visually consistent with the hotel brand.
- **Given** an administrator changes approved public content, **when** it is published, **then** guests see the updated content in the relevant public area.

### US-02: Discover Room Choices

**As a** guest, **I want** to browse room types and individual room details **so that** I can choose accommodation appropriate to my party and stay.

**Personas:** P-01; supported by P-02  
**Requirements:** FR-02, FR-11, NFR-01, NFR-02

**Acceptance Criteria**

- **Given** room types are configured, **when** I browse rooms, **then** I see their descriptions, amenities, imagery, capacity, and pricing context.
- **Given** I have accessibility needs or use a small screen, **when** I review room information, **then** the content remains navigable and understandable without relying on pointer-only interactions.
- **Given** a room or room type is no longer available for public sale, **when** I browse rooms, **then** it is not presented as an available booking option.

## Epic 2: Guest Identity and Reservation Self-Service

### US-03: Create and Use a Guest Account

**As a** guest, **I want** to register and sign in before booking **so that** my reservations are securely linked to me.

**Personas:** P-01  
**Requirements:** FR-05, FR-06, NFR-02, NFR-08

**Acceptance Criteria**

- **Given** I do not have an account, **when** I provide valid registration details, **then** I can create an account and sign in.
- **Given** I am signed in, **when** I begin a booking, **then** the booking is associated with my account.
- **Given** I am not authenticated, **when** I attempt to continue to the booking confirmation step, **then** I must register or sign in before the reservation is created.

### US-04: Manage My Reservations

**As a** signed-in guest, **I want** to view and manage my own reservations **so that** I can prepare for or change my stay.

**Personas:** P-01  
**Requirements:** FR-06, FR-08, NFR-02

**Acceptance Criteria**

- **Given** I am signed in, **when** I open my booking area, **then** I can view only reservations associated with my account, including stay details, payment state, and booking history.
- **Given** my reservation is eligible for cancellation under its rate-plan policy, **when** I request cancellation, **then** I see the applicable outcome before confirming the cancellation.
- **Given** my reservation is not eligible for a refund, **when** I request cancellation, **then** the system explains the policy outcome and does not promise an ineligible refund.

## Epic 3: Availability, Reservation, and Pricing

### US-05: Search Accurate Availability

**As a** guest, **I want** to search by dates and party size **so that** I see rooms that can actually accommodate my stay.

**Personas:** P-01; supported by P-03 and P-04  
**Requirements:** FR-03, FR-04, FR-09, FR-10, NFR-04

**Acceptance Criteria**

- **Given** I enter valid arrival and departure dates and guest information, **when** I search, **then** I see only physical rooms that are available, sellable, and suitable for the requested stay.
- **Given** I enter an invalid or incomplete date range, **when** I search, **then** the system identifies the input problem without creating a reservation.
- **Given** a room is occupied, in maintenance, or out of service for any requested night, **when** I search, **then** that room is excluded from applicable results.

### US-06: Choose a Rate Plan and Review Booking Terms

**As a** guest, **I want** to choose a room and rate plan with clear total pricing and terms **so that** I can make an informed purchase decision.

**Personas:** P-01; supported by P-02  
**Requirements:** FR-11, FR-12, FR-13

**Acceptance Criteria**

- **Given** eligible rooms are available, **when** I select one, **then** I can see applicable rate plans, total cost, and cancellation, deposit, and refund terms before payment.
- **Given** I change my selected room, dates, guests, or rate plan, **when** the booking summary refreshes, **then** the displayed total and terms reflect the revised selection.
- **Given** a rate plan is no longer valid, **when** I attempt to continue, **then** I must select a currently valid alternative before payment.

### US-07: Create a Conflict-Free Reservation

**As a** guest, **I want** my confirmed reservation to hold a specific available room **so that** I do not arrive to find that my room was sold to someone else.

**Personas:** P-01; supported by P-03 and P-02  
**Requirements:** FR-09, FR-10, FR-14, NFR-04

**Acceptance Criteria**

- **Given** I have selected an available room and valid rate plan, **when** my booking is confirmed, **then** the system assigns the reservation to one specific physical room.
- **Given** another booking attempt targets the same room and overlapping dates, **when** one reservation completes first, **then** the other attempt cannot create a conflicting confirmed reservation.
- **Given** availability changes before confirmation, **when** I attempt to finalize my booking, **then** the system informs me and requires a new available selection.

## Epic 4: Payments, Confirmation, and Refunds

### US-08: Pay for a Booking Online

**As a** guest, **I want** to pay the full booking amount online **so that** my reservation can be confirmed without manual payment collection.

**Personas:** P-01; supported by P-05  
**Requirements:** FR-15, FR-16, FR-17, FR-18, NFR-08

**Acceptance Criteria**

- **Given** my booking summary is valid, **when** I submit payment through the configured gateway, **then** the system records the resulting payment status and gateway reference against the reservation.
- **Given** payment succeeds, **when** the gateway response is confirmed, **then** the reservation proceeds to confirmed status.
- **Given** payment fails or is cancelled, **when** the gateway returns that outcome, **then** no confirmed reservation is created and I receive a clear next-step message.

### US-09: Receive Booking Confirmation

**As a** guest, **I want** a confirmed booking record and email confirmation **so that** I can rely on my travel arrangements.

**Personas:** P-01; supported by P-03  
**Requirements:** FR-07, FR-14, FR-17

**Acceptance Criteria**

- **Given** my payment and reservation are successfully confirmed, **when** processing completes, **then** I see a confirmation containing the booking reference, stay details, assigned room information, price, and payment status.
- **Given** a booking is confirmed, **when** the confirmation is issued, **then** an email confirmation is sent to the account email address.
- **Given** confirmation delivery cannot be completed immediately, **when** I revisit my booking area, **then** the confirmed reservation remains visible with its booking reference.

### US-10: Process Cancellations and Refunds

**As an** authorized guest or staff member, **I want** cancellations and refunds to follow the selected rate-plan policy **so that** outcomes are fair, consistent, and traceable.

**Personas:** P-01, P-03, P-05, P-02  
**Requirements:** FR-08, FR-12, FR-17, FR-18, FR-25

**Acceptance Criteria**

- **Given** a cancellation is requested, **when** the reservation policy is evaluated, **then** the system determines whether cancellation and refund are permitted and presents the applicable outcome.
- **Given** an eligible refund is completed through the payment gateway, **when** the result is received, **then** the payment history records the refund amount, status, reference, and related reservation.
- **Given** staff performs a cancellation or refund action, **when** the action is saved, **then** an audit record captures the actor, action, affected reservation, and timestamp.

## Epic 5: Staff Access and Hotel Configuration

### US-11: Access the Correct Staff Workspace

**As a** hotel staff member, **I want** access that matches my job role **so that** I can perform my work without exposing unrelated hotel controls.

**Personas:** P-02, P-03, P-04, P-05  
**Requirements:** FR-19, FR-20, NFR-02, NFR-08

**Acceptance Criteria**

- **Given** I sign in as an administrator, front-desk agent, housekeeping coordinator, or finance staff member, **when** I open the dashboard, **then** I see the permitted features for my assigned role.
- **Given** I do not have permission for an action, **when** I attempt to access it directly or through navigation, **then** the action is unavailable or denied.
- **Given** an administrator changes a staff role assignment, **when** the staff member next accesses the dashboard, **then** the updated permissions apply.

### US-12: Manage Rooms, Room Types, and Operational Status

**As an** administrator or authorized operations staff member, **I want** to manage the hotel’s physical rooms and room types **so that** bookable inventory accurately reflects the hotel.

**Personas:** P-02, P-04; supported by P-03  
**Requirements:** FR-09, FR-11, FR-22, FR-23

**Acceptance Criteria**

- **Given** I have the required permission, **when** I create or update a room type, **then** I can maintain its description, amenities, media, capacity, occupancy rules, and public pricing context.
- **Given** I have the required permission, **when** I create or update a physical room, **then** I can maintain its identifier, type, capacity, and operational status.
- **Given** I mark a room unavailable for maintenance or out of service, **when** the status overlaps requested dates, **then** that room is excluded from new availability results for those dates.

### US-13: Configure Pricing and Booking Policies

**As an** administrator, **I want** to configure rate plans and their rules **so that** the hotel can offer appropriate prices and cancellation terms.

**Personas:** P-02; supported by P-03 and P-01  
**Requirements:** FR-12, FR-13, FR-23, FR-25

**Acceptance Criteria**

- **Given** I am authorized to manage rates, **when** I create or update a rate plan, **then** I can define pricing and cancellation, deposit, and refund rules.
- **Given** I update a rate plan, **when** the change is saved, **then** newly quoted bookings use the valid configured terms while existing reservations retain their recorded booking terms.
- **Given** I change a rate plan or policy, **when** the change is saved, **then** an audit record captures the change and its actor.

## Epic 6: Reservation Operations and Reporting

### US-14: Operate Reservations and Customer Records

**As a** front-desk agent or administrator, **I want** to find and manage reservations and customers **so that** I can support guests throughout their stay.

**Personas:** P-03, P-02  
**Requirements:** FR-19, FR-21, FR-25

**Acceptance Criteria**

- **Given** I have authorized staff access, **when** I search by guest or booking reference, **then** I can view relevant reservation, customer, assigned-room, policy, and payment details.
- **Given** an operational change is allowed by policy and my role, **when** I update a reservation, **then** the system preserves availability integrity and records the updated details.
- **Given** I alter a material reservation or customer-related operational record, **when** the change is saved, **then** an audit record is created.

### US-15: Coordinate Room Readiness

**As a** housekeeping coordinator, **I want** to view room occupancy and update permitted room status **so that** rooms are prepared or withheld appropriately.

**Personas:** P-04; supported by P-03 and P-02  
**Requirements:** FR-09, FR-10, FR-20, FR-22

**Acceptance Criteria**

- **Given** I sign in with the housekeeping role, **when** I view room operations, **then** I can see the occupancy and status information needed to prepare rooms.
- **Given** I identify a room requiring operational attention, **when** I set a permitted status or maintenance period, **then** the change affects availability according to my authorization.
- **Given** I try to access pricing, finance, or administrative-only controls, **when** I navigate the dashboard, **then** those controls are not available to me.

### US-16: Review Operations, Finance, and Audit Reports

**As an** authorized administrator, front-desk agent, or finance staff member, **I want** reports and audit history appropriate to my role **so that** I can operate and govern the hotel with accurate information.

**Personas:** P-02, P-03, P-05  
**Requirements:** FR-24, FR-25, NFR-05

**Acceptance Criteria**

- **Given** I have reporting access, **when** I select an authorized report, **then** I can review reservation, occupancy or availability, customer, payment, and refund information relevant to my role.
- **Given** I am finance staff, **when** I review financial reporting, **then** I can access payment and refund records without receiving unrestricted hotel-configuration access.
- **Given** I review audit history, **when** I filter material actions, **then** I can identify the actor, action, affected business record, and timestamp.

## Coverage Summary

| Feature area | Stories | Primary requirement coverage |
| --- | --- | --- |
| Public experience | US-01 to US-02 | FR-01 to FR-04, FR-11, NFR-01 to NFR-03 |
| Guest identity and self-service | US-03 to US-04 | FR-05 to FR-08 |
| Availability, pricing, and reservation integrity | US-05 to US-07 | FR-03 to FR-04, FR-09 to FR-14, NFR-04 |
| Payments, confirmation, and refunds | US-08 to US-10 | FR-07 to FR-08, FR-15 to FR-18 |
| Staff configuration and access | US-11 to US-13 | FR-09, FR-11 to FR-12, FR-19 to FR-20, FR-22 to FR-23 |
| Operations and reporting | US-14 to US-16 | FR-19 to FR-25, NFR-05 |

## INVEST Review

The 16 stories are valuable and testable outcomes with defined personas and acceptance criteria. Stories are feature-based and medium-granularity; implementation work may split individual acceptance scenarios into smaller engineering tasks while retaining the user-facing outcome. Shared requirements are referenced rather than duplicated, preserving negotiability and independent review.

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
