# Hotel Booking Application Requirements Clarification

## How to Respond
Fill in every `[Answer]:` tag with the letter that best matches your decision. If none applies, select `X` and describe your preference after the tag. These answers will define the first production-ready release.

## Question 1: Guest Account and Booking Access
How should guests identify themselves when making and managing a reservation?

A) Account required before booking; guests use email and password to access bookings.

B) Guest checkout allowed; a signed-in account is optional and bookings are managed through a secure emailed link.

C) Guest checkout only; bookings are managed with booking reference and email verification.

X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 2: Reservation and Payment Flow
Which payment model should the first release support?

A) No online payment; staff collect payment at check-in or check-out.

B) Full payment online at booking through a payment provider.

C) Deposit online at booking; the balance is paid at the hotel.

D) Card authorization or guarantee at booking; payment is captured by staff later.

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 3: Payment Provider Readiness
What level of payment integration is required for the initial release?

A) Production payment gateway integration, with test and live configuration support.

B) Test-mode gateway integration only, suitable for a demo or training environment.

C) Payment workflow and status tracking only; no gateway integration in this release.

X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 4: Booking Rules and Policies
Which baseline booking policy should be implemented?

A) Flexible rate: cancellation without fee until a configurable cutoff; staff configure refund rules.

B) Non-refundable rate only: bookings cannot be cancelled for a refund.

C) Multiple rate plans with configurable cancellation, deposit, and refund policies per plan.

X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 5: Initial Inventory and Availability Model
How should room inventory be represented in the first release?

A) Room-type inventory only: availability is tracked as a count per room type and date.

B) Physical-room inventory: every reservation is allocated to a specific room, with maintenance and out-of-service dates.

C) Both: sell by room type initially, then assign guests to physical rooms in the admin dashboard.

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 6: Administrative Access
Which staff access model is needed?

A) One administrator role with full hotel-management access.

B) Administrator and staff roles; staff have limited operational access.

C) Administrator, front-desk, housekeeping, and finance roles with separate permissions.

X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 7: Initial Public Website Content
What content scope should accompany the booking journey?

A) Core pages only: home, rooms, availability search, booking, confirmation, and booking management.

B) Core pages plus hotel information: amenities, gallery, location, contact, and policy pages.

C) Full marketing site: core pages, hotel information, offers, events, and local-area content.

X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 8: Technology and Deployment Preference
What delivery target should guide the architecture?

A) AWS-hosted production architecture using managed services.

B) Container-ready application that can be deployed to any cloud or on premises.

C) Local development/demo application only; deployment architecture can be deferred.

X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 9: Quality Targets
Which quality baseline should be treated as a release requirement?

A) Production baseline: responsive design, keyboard-accessible user journeys, audit logging, backups, monitoring, and automated tests.

B) Standard baseline: responsive design and automated tests; operational hardening is deferred.

C) Prototype baseline: visual and functional demonstration is the priority; formal quality targets are deferred.

X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 10: Resiliency Extension
Should the resiliency baseline be applied to this project?

A) Yes — apply the resiliency baseline as directional best practices and design-time guidance for fault tolerance, high availability, observability, and recoverability.

B) No — skip the resiliency baseline for this project.

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 11: Security Extension
Should security extension rules be enforced for this project?

A) Yes — enforce all security rules as blocking constraints.

B) No — skip all security rules.

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 12: Property-Based Testing Extension
Should property-based testing rules be enforced for this project?

A) Yes — enforce property-based testing rules for applicable business logic, data transformations, serialization, and stateful components.

B) Partial — enforce property-based testing rules only for pure functions and serialization round-trips.

C) No — skip property-based testing rules.

X) Other (please describe after [Answer]: tag below)

[Answer]: C
