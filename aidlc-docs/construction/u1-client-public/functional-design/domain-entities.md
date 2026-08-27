# U1 Domain Entities and View Models

## Content Models

| Model | Key fields | Purpose |
| --- | --- | --- |
| HotelContent | name, summary, amenities, location, contact, policy links | Renders reusable hotel information. |
| Promotion | id, title, summary, image, callToAction, eligibilityText | Drives the promotion-led home-page entry point. |
| RoomPresentation | roomTypeId, name, images, amenities, capacity, priceContext | Displays room discovery details without owning availability truth. |

## Discovery and Booking View Models

| Model | Key fields | Purpose |
| --- | --- | --- |
| AvailabilitySearchInput | arrivalDate, departureDate, guestCount, roomCount, preference | Captures guest search intent. |
| FieldIssue | field, message, severity | Represents client-detected actionable validation feedback. |
| SearchResult | searchCriteria, options, emptyMessage, status | Displays Booking Service availability/quote response. |
| BookableOption | roomId, roomType, ratePlan, total, policySummary, status | Presents a server-authoritative option. |
| BookingDraft | optionId, guestDetails, consent, status | Holds UI-only in-progress booking information. |
| BookingConfirmation | bookingReference, stayDetails, paymentStatus, deliveryStatus | Displays authoritative completion information. |
| ReservationSummary | reservationId, dates, room, status, total, cancellationState | Displays a guest-owned reservation. |

## Session and UI Models

| Model | Key fields | Purpose |
| --- | --- | --- |
| ActorContext | actorId, actorType, roles, authenticated | Drives client navigation and route guard decisions. |
| RouteGuardState | intendedPath, accessResult, redirectTarget | Preserves navigation intent during authentication/authorization checks. |
| AsyncViewState | status, data, error, retryAction | Standardizes loading, ready, empty, and failed UI states. |
| StaffShellItem | route, label, requiredRole, status | Renders role-aware staff navigation and skeleton boundaries. |

## Ownership Constraints

These client models are display/request representations. Backend services own persistent user, room, rate, reservation, payment, refund, permission, and audit entities. U1 may cache server responses transiently but must not treat cached data as the authoritative source for business decisions.
