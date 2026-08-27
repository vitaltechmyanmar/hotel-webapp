export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ready'; data: T }
  | { status: 'empty'; message: string }
  | { status: 'error'; message: string; retryable: boolean }

export type Role = 'guest' | 'administrator' | 'front-desk' | 'housekeeping' | 'finance'

export interface ActorContext {
  id: string
  name: string
  roles: Role[]
}

export interface Promotion {
  id: string
  eyebrow: string
  title: string
  description: string
  actionLabel: string
  actionPath: string
}

export interface HotelHighlight {
  title: string
  description: string
  icon: string
}

export interface Room {
  id: string
  name: string
  description: string
  amenities: string[]
  imageUrl: string
  imageAlt: string
  capacity: number
  priceContext: string
  publicSaleEligible: boolean
}

export interface AvailabilitySearchInput {
  arrivalDate: string
  departureDate: string
  guests: number
  rooms: number
}

export interface BookableOption {
  id: string
  roomName: string
  rateName: string
  priceContext: string
  terms: string
}

export interface FieldIssue {
  field: keyof AvailabilitySearchInput | 'email' | 'password' | 'name'
  message: string
}

export interface ReservationSummary {
  id: string
  roomName: string
  arrivalDate: string
  departureDate: string
  paymentStatus: 'pending' | 'paid' | 'refunded'
}

export interface KnownOutcomeError extends Error {
  retryable: boolean
}
