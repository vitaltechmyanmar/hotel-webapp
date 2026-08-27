import type {
  ActorContext,
  AvailabilitySearchInput,
  BookableOption,
  Promotion,
  ReservationSummary,
  Room,
} from '../domain/models'

export interface IdentityClient {
  getActor(): Promise<ActorContext | null>
  signIn(email: string, password: string): Promise<ActorContext>
  register(name: string, email: string, password: string): Promise<ActorContext>
}

export interface CatalogClient {
  getPromotions(): Promise<Promotion[]>
  getRooms(): Promise<Room[]>
}

export interface BookingClient {
  searchAvailability(input: AvailabilitySearchInput): Promise<BookableOption[]>
  getReservations(): Promise<ReservationSummary[]>
  getReservation(reservationId: string): Promise<ReservationSummary | null>
  requestCancellation(reservationId: string): Promise<void>
}

export interface PaymentClient {
  getLaunchStatus(): Promise<'integration-pending'>
}

export interface OperationsClient {
  getStaffShell(): Promise<{ label: string; path: string }[]>
}

export interface ReportingClient {
  getShellStatus(): Promise<'integration-pending'>
}
