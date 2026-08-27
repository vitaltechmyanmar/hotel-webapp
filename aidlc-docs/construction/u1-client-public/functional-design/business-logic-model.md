# U1 Business Logic Model

## Purpose

U1 turns hotel/public/guest/staff route state into accessible user interactions and documented service requests. It does not determine pricing, authorization, room allocation, payment outcomes, or reservation state; those decisions remain with backend services.

## Public Discovery Flow

1. The landing page presents curated promotional offers as the primary entry point, followed by hotel highlights and room discovery calls to action.
2. A guest can move from a promotion or navigation to room discovery and availability search.
3. The availability form collects arrival date, departure date, guest count, and room preference/count as applicable.
4. The client validates actionable input before requesting Booking Service availability/quote data.
5. The client renders available room options, rates, and next actions using backend-provided facts.

## Guest Flow Models

| Flow | Client responsibility | Backend responsibility |
| --- | --- | --- |
| Registration/sign-in | Collect credentials, show inline validation, establish client session state. | Identity/Access creates account/session and returns actor context. |
| Availability/quote | Collect search input, maintain request state, render results/errors. | Booking evaluates inventory, prices, rate terms, and quote. |
| Booking/payment | Present selected quote, collect required UI input, redirect or embed provider session as designed later. | Booking/Payment create reservation/payment state and return outcome. |
| Confirmation | Render confirmation reference and stay details. | Booking/Payment/Notification confirm allocation, payment, and delivery. |
| Reservation management | List reservations and cancellation requests for the signed-in guest. | Booking evaluates ownership and cancellation eligibility. |
| Staff shell | Render navigation/route guard/skeleton area from actor role. | Identity/Operations authorizes data and staff actions. |

## Client State Model

| State | Meaning | Allowed transition |
| --- | --- | --- |
| Idle | No request is in progress. | User input or route load begins a request. |
| Editing | A form contains editable data. | Validation, submit, reset, or navigation. |
| Invalid | Client detected actionable input issue. | User corrects field(s). |
| Loading | Request is in flight. | Success, expected failure, or unexpected failure. |
| Ready | Server data is available for display. | User changes input, takes action, or navigates. |
| Empty | Valid request returned no displayable results. | User changes search/filter or navigates. |
| Failed | Request could not complete. | Retry, correct input, return, or navigate away. |

## Feedback Model

- Field-specific issues appear inline near the related input and are announced accessibly.
- Expected workflow outcomes, such as no availability, failed payment, or ineligible cancellation, appear in contextual page-level feedback with a clear next action.
- Unavailable/unknown failures use a generic retry-oriented message; technical details are not exposed to guests.
- The design system provides consistent success, warning, error, loading, and empty-state patterns.
