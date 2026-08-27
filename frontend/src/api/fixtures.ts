import type { ActorContext, BookableOption, HotelHighlight, Promotion, ReservationSummary, Room } from '../domain/models'

export const promotions: Promotion[] = [
  {
    id: 'weekend-escape',
    eyebrow: 'A considered city stay',
    title: 'Make space for a slower weekend.',
    description: 'Stay close to the station, the river walk, and a calm night’s rest.',
    actionLabel: 'Explore rooms',
    actionPath: '/rooms',
  },
]

export const highlights: HotelHighlight[] = [
  { icon: '◎', title: 'Central, never hectic', description: 'A practical base for business days and unhurried weekends.' },
  { icon: '◈', title: 'Comfort in the details', description: 'Thoughtful rooms, generous breakfasts, and helpful local advice.' },
  { icon: '◌', title: 'Easy to arrive', description: 'A short walk from transport with straightforward check-in.' },
]

export const rooms: Room[] = [
  {
    id: 'classic-king',
    name: 'Classic King',
    description: 'A quiet, light-filled room designed for an easy city stay.',
    amenities: ['King bed', 'Workspace', 'Rain shower', 'Fast Wi-Fi'],
    imageUrl: '/images/classic-king.svg',
    imageAlt: 'Warm hotel room with a king bed and natural light',
    capacity: 2,
    priceContext: 'From $129 per night',
    publicSaleEligible: true,
  },
  {
    id: 'garden-twin',
    name: 'Garden Twin',
    description: 'Flexible twin beds with a restful outlook and extra space to settle in.',
    amenities: ['Two twin beds', 'Garden view', 'Tea service', 'Fast Wi-Fi'],
    imageUrl: '/images/garden-twin.svg',
    imageAlt: 'Hotel room with twin beds and a calm neutral interior',
    capacity: 2,
    priceContext: 'From $145 per night',
    publicSaleEligible: true,
  },
  {
    id: 'private-suite',
    name: 'Private Suite',
    description: 'Not currently offered online.',
    amenities: [],
    imageUrl: '',
    imageAlt: '',
    capacity: 0,
    priceContext: '',
    publicSaleEligible: false,
  },
]

export const options: BookableOption[] = [
  { id: 'classic-flex', roomName: 'Classic King', rateName: 'Flexible Stay', priceContext: '$129 per night', terms: 'Changes allowed up to 48 hours before arrival.' },
  { id: 'garden-flex', roomName: 'Garden Twin', rateName: 'Flexible Stay', priceContext: '$145 per night', terms: 'Changes allowed up to 48 hours before arrival.' },
]

export const guest: ActorContext = { id: 'guest-001', name: 'Alex Morgan', roles: ['guest'] }

export const reservations: ReservationSummary[] = [
  { id: 'RES-1042', roomName: 'Classic King', arrivalDate: '2026-10-18', departureDate: '2026-10-21', paymentStatus: 'pending' },
]
