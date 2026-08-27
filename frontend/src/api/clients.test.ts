import { describe, expect, it } from 'vitest'
import { bookingClient, catalogClient, identityClient, paymentClient } from './clients'
import { apiFreshnessPolicy } from './policy'
import { retryIdempotentRead } from '../features/availability/AvailabilityPage'

describe('fixture adapter contract boundaries', () => {
  it('maps fixture-owned display data without exposing private sale inventory', async () => {
    const rooms = await catalogClient.getRooms()
    expect(rooms.find((room) => room.id === 'classic-king')?.priceContext).toBe('From $129 per night')
    expect(rooms.find((room) => room.id === 'private-suite')?.publicSaleEligible).toBe(false)
  })

  it('returns typed known outcomes for invalid identity and unimplemented cancellation', async () => {
    await expect(identityClient.signIn('invalid', 'short')).rejects.toMatchObject({ retryable: false })
    await expect(bookingClient.requestCancellation('RES-1042')).rejects.toMatchObject({ retryable: false })
  })

  it('keeps backend authority for options and payment outcomes', async () => {
    const options = await bookingClient.searchAvailability({ arrivalDate: '2027-10-18', departureDate: '2027-10-21', guests: 2, rooms: 1 })
    expect(options[0]).toMatchObject({ roomName: 'Classic King', priceContext: '$129 per night' })
    await expect(paymentClient.getLaunchStatus()).resolves.toBe('integration-pending')
  })

  it('documents request-fresh dynamic boundaries and prevents automatic retries for known nonretryable outcomes', async () => {
    expect(apiFreshnessPolicy).toMatchObject({ availability: 'request-fresh', writes: 'explicit-user-resubmission-only' })
    let calls = 0
    await expect(retryIdempotentRead(async () => { calls += 1; throw Object.assign(new Error('no retry'), { retryable: false }) })).rejects.toThrow('no retry')
    expect(calls).toBe(1)
  })
})
