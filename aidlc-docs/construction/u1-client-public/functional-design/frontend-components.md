# U1 Frontend Component Design

## Route Hierarchy

| Route area | Main components | Access |
| --- | --- | --- |
| Public home | AppShell, Header, PromotionHero, HotelHighlights, RoomTeaser, Footer | Public |
| Room discovery | RoomCatalogPage, RoomFilter, RoomCard, RoomDetailPanel | Public |
| Availability | AvailabilitySearchForm, SearchResults, RateOptionCard, EmptyState, ContextFeedback | Public |
| Guest access | SignInForm, RegistrationForm, SessionRedirect | Public/guest transition |
| Booking | BookingSummary, GuestDetailsForm, PaymentLaunchPanel, BookingOutcome | Guest |
| Guest reservations | ReservationList, ReservationDetail, CancellationRequestPanel | Guest |
| Staff shell | StaffAppShell, RoleNavigation, ProtectedRoute, StaffPageSkeleton | Staff |

## Key Component Contracts

| Component | Inputs/state | User interactions | Service integration |
| --- | --- | --- | --- |
| PromotionHero | promotion content | Opens offer/discovery CTA. | None initially; content source is configurable. |
| AvailabilitySearchForm | `AvailabilitySearchInput`, `FieldIssue[]`, submit state | Set dates/guests, submit, correct errors. | Calls Booking availability/quote adapter. |
| SearchResults | `AsyncViewState<SearchResult>` | Select option, adjust search, retry. | Receives mapped Booking response. |
| RateOptionCard | `BookableOption` | Select rate/continue booking. | Passes selection to booking route; no price calculations. |
| SignInForm/RegistrationForm | credentials, field issues, submit state | Authenticate/register, return to intended route. | Calls Identity adapter. |
| BookingSummary | selected option and guest UI state | Review, edit, launch payment. | Calls Booking/Payment adapters through client API layer. |
| ReservationList | `AsyncViewState<ReservationSummary[]>` | Open reservation, request cancellation. | Calls Booking adapter. |
| ProtectedRoute | `ActorContext`, role requirement | Redirect or render child route. | Reads client session/Identity response. |
| StaffAppShell | `ActorContext`, `StaffShellItem[]` | Navigate role-allowed skeleton routes. | No operational data in U1. |

## Form Validation and Interaction Rules

- Validate required dates, date order, and numeric guest/room values before calling services.
- Keep validation synchronous and local for input-format issues; render backend business outcomes as contextual feedback.
- Disable duplicate submits while a request is loading, but preserve entered values after failure.
- Provide loading indicators and explicit success/error status regions for asynchronous operations.
- Use stable automation hooks for interactive elements during implementation, following `{component}-{element-role}` naming.

## API Integration Boundaries

| Client adapter | Backend owner | U1 usage |
| --- | --- | --- |
| IdentityClient | Identity and Access Service | Register, sign in, session/actor retrieval. |
| CatalogClient | Catalog and Inventory Service | Public room information. |
| BookingClient | Booking Service | Availability, quotes, reservation details, cancellation requests. |
| PaymentClient | Payment and Notification Service | Payment session launch and completion status. |
| OperationsClient | Hotel Operations Service | Route contract only; U6 supplies workflows. |
| ReportingClient | Reporting and Audit Service | Route contract only; U7 supplies report UI. |

## State Management Boundaries

- Global client state contains actor/session context, design settings, and route-level UI state.
- Route-local state owns forms, selected options, transient feedback, and pending submission state.
- Server response caches are invalidated or refreshed after visible booking/reservation outcomes; backend responses remain authoritative.
