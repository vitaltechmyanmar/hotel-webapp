import type { BookingClient, CatalogClient, IdentityClient, OperationsClient, PaymentClient, ReportingClient } from './contracts'
import { guest, options, promotions, reservations, rooms } from './fixtures'
import type { AvailabilitySearchInput, KnownOutcomeError } from '../domain/models'

const wait = async (): Promise<void> => new Promise((resolve) => window.setTimeout(resolve, 160))

const knownError = (message: string, retryable: boolean): KnownOutcomeError => {
  const error = new Error(message) as KnownOutcomeError
  error.retryable = retryable
  return error
}

export const identityClient: IdentityClient = {
  async getActor() {
    await wait()
    return null
  },
  async signIn(email, password) {
    await wait()
    if (!email.includes('@') || password.length < 8) throw knownError('Check your email address and password, then try again.', false)
    return guest
  },
  async register(name, email, password) {
    await wait()
    if (!name.trim() || !email.includes('@') || password.length < 8) throw knownError('Enter your name, a valid email address, and a password of at least eight characters.', false)
    return { ...guest, name }
  },
}

export const catalogClient: CatalogClient = {
  async getPromotions() { await wait(); return promotions },
  async getRooms() { await wait(); return rooms },
}

export const bookingClient: BookingClient = {
  async searchAvailability(input: AvailabilitySearchInput) {
    await wait()
    if (input.guests > 4) return []
    return options
  },
  async getReservations() { await wait(); return reservations },
  async getReservation(reservationId) { await wait(); return reservations.find((item) => item.id === reservationId) ?? null },
  async requestCancellation() { await wait(); throw knownError('Cancellation is pending service integration. No reservation was changed.', false) },
}

export const paymentClient: PaymentClient = { async getLaunchStatus() { await wait(); return 'integration-pending' } }
export const operationsClient: OperationsClient = { async getStaffShell() { await wait(); return [{ label: 'Overview', path: '/staff' }, { label: 'Operations', path: '/staff/operations' }] } }
export const reportingClient: ReportingClient = { async getShellStatus() { await wait(); return 'integration-pending' } }
