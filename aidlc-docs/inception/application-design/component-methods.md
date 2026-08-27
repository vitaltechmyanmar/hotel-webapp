# Component Method Contracts

Method signatures describe high-level contracts only. Validation rules, algorithms, state-transition details, and provider error behavior will be defined in per-unit Functional Design and NFR Design.

## Identity and Access

```text
registerGuest(input: GuestRegistrationInput): GuestAccount
signIn(input: CredentialsInput): AuthenticatedSession
signOut(sessionId: SessionId): void
getCurrentActor(sessionId: SessionId): ActorContext
assignStaffRole(input: StaffRoleAssignmentInput, actor: ActorContext): StaffRole
assertPermission(actor: ActorContext, permission: Permission): void
```

## Hotel Catalog and Inventory

```text
createRoomType(input: RoomTypeInput, actor: ActorContext): RoomType
updateRoomType(roomTypeId: RoomTypeId, input: RoomTypeInput, actor: ActorContext): RoomType
createPhysicalRoom(input: PhysicalRoomInput, actor: ActorContext): PhysicalRoom
updateRoomOperationalStatus(roomId: RoomId, input: RoomStatusInput, actor: ActorContext): PhysicalRoom
listPublicRoomTypes(): RoomTypeSummary[]
```

## Availability and Pricing

```text
searchAvailability(query: AvailabilityQuery): AvailableRoomOption[]
createQuote(input: QuoteRequest): BookingQuote
createRatePlan(input: RatePlanInput, actor: ActorContext): RatePlan
updateRatePlan(ratePlanId: RatePlanId, input: RatePlanInput, actor: ActorContext): RatePlan
validateRoomEligibility(query: AvailabilityQuery, roomId: RoomId): EligibilityResult
```

## Reservation

```text
createReservation(input: ReservationDraftInput, actor: GuestActor): PendingReservation
confirmReservation(input: ReservationConfirmationInput): ConfirmedReservation
getGuestReservations(guestId: GuestId): ReservationSummary[]
getReservation(reservationId: ReservationId, actor: ActorContext): ReservationDetail
requestCancellation(reservationId: ReservationId, actor: ActorContext): CancellationOutcome
applyStaffReservationChange(input: StaffReservationChangeInput, actor: StaffActor): ReservationDetail
```

## Payment

```text
startPayment(input: PaymentInitiationInput, actor: GuestActor): PaymentSession
recordPaymentOutcome(input: PaymentProviderOutcome): PaymentRecord
requestRefund(input: RefundRequest, actor: StaffActor): RefundRecord
getPaymentHistory(reservationId: ReservationId, actor: ActorContext): PaymentRecord[]
```

## Notification

```text
sendBookingConfirmation(reservationId: ReservationId): DeliveryResult
sendOperationalNotification(input: NotificationRequest): DeliveryResult
getDeliveryHistory(reservationId: ReservationId, actor: ActorContext): DeliveryRecord[]
```

## Hotel Operations

```text
searchOperationalReservations(query: ReservationSearchQuery, actor: StaffActor): ReservationSummary[]
manageCustomer(input: CustomerManagementInput, actor: StaffActor): GuestProfile
setRoomAvailability(input: RoomAvailabilityCommand, actor: StaffActor): PhysicalRoom
manageBookingPolicy(input: BookingPolicyInput, actor: AdminActor): BookingPolicy
```

## Reporting and Audit

```text
getOperationsReport(query: OperationsReportQuery, actor: StaffActor): OperationsReport
getFinancialReport(query: FinancialReportQuery, actor: StaffActor): FinancialReport
listAuditEvents(query: AuditQuery, actor: StaffActor): AuditEvent[]
recordAuditEvent(event: MaterialActionEvent): AuditEvent
```

## Integration Ports

```text
PaymentProviderPort.createPayment(input: ProviderPaymentRequest): ProviderPaymentSession
PaymentProviderPort.refund(input: ProviderRefundRequest): ProviderRefundResult
EmailProviderPort.send(input: EmailMessage): ProviderDeliveryResult
ConfigurationPort.get(key: ConfigurationKey): ConfigurationValue
TelemetryPort.record(event: TelemetryEvent): void
```

## Contract Notes

- Public and guest methods return only data appropriate to the caller’s identity and scope.
- Staff methods require an actor context and permission assertion before invoking domain changes.
- Payment provider callbacks are normalized into `PaymentProviderOutcome` before they change reservation/payment state.
- Reservation confirmation depends on a successful payment outcome and a valid inventory allocation, but the sequencing mechanics are deferred to Functional Design.
- API transport types and persistence models are implementation concerns; these contracts express business-facing inputs and outputs.
