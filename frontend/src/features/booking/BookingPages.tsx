import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { paymentClient } from '../../api/clients'
import { ContextFeedback, LoadingState } from '../../components/ui/AsyncFeedback'
import type { AvailabilitySearchInput, BookableOption } from '../../domain/models'

interface BookingLocation { option?: BookableOption; input?: AvailabilitySearchInput }

export const BookingPage = () => {
  const { state } = useLocation(); const { option, input } = (state as BookingLocation | null) ?? {}
  const [guestName, setGuestName] = useState(''); const [guestEmail, setGuestEmail] = useState('')
  if (!option || !input) return <section className="page"><ContextFeedback tone="warning" title="Choose a rate first"><p>Start with availability to choose a rate option before continuing.</p><Link className="button" to="/availability" data-testid="booking-availability-link">Check availability</Link></ContextFeedback></section>
  return <section className="page"><p className="eyebrow">Booking review</p><h1>Review your requested stay</h1><BookingSummary option={option} input={input} /><GuestDetailsForm name={guestName} email={guestEmail} onName={setGuestName} onEmail={setGuestEmail} /><PaymentLaunchPanel /></section>
}

export const BookingSummary = ({ option, input }: { option: BookableOption; input: AvailabilitySearchInput }) => <section className="card"><h2>{option.roomName}</h2><p><strong>{option.rateName}</strong> · {option.priceContext}</p><p>{input.arrivalDate} to {input.departureDate} · {input.guests} guest(s), {input.rooms} room(s)</p><p>{option.terms}</p><ContextFeedback tone="info" title="Request only">A booking is not confirmed until the Booking and Payment services return an authoritative outcome.</ContextFeedback></section>

export const GuestDetailsForm = ({ name, email, onName, onEmail }: { name: string; email: string; onName: (value: string) => void; onEmail: (value: string) => void }) => <form className="card" onSubmit={(event) => event.preventDefault()}><h2>Guest details</h2><div className="field"><label htmlFor="guest-name">Name</label><input id="guest-name" value={name} onChange={(event) => onName(event.target.value)} autoComplete="name" data-testid="guest-details-name-input" /></div><div className="field"><label htmlFor="guest-email">Email</label><input id="guest-email" type="email" value={email} onChange={(event) => onEmail(event.target.value)} autoComplete="email" data-testid="guest-details-email-input" /></div></form>

export const PaymentLaunchPanel = () => {
  const [status, setStatus] = useState<'loading' | 'integration-pending'>('loading')
  useEffect(() => { paymentClient.getLaunchStatus().then((value) => setStatus(value)) }, [])
  if (status === 'loading') return <LoadingState label="Checking payment handoff" />
  return <section className="card"><h2>Payment</h2><ContextFeedback tone="warning" title="Payment integration pending">A payment provider session cannot be launched until the Payment service publishes its approved contract.</ContextFeedback><button type="button" disabled data-testid="payment-launch-button">Payment unavailable</button></section>
}

export const BookingOutcome = () => <section className="page"><p className="eyebrow">Booking outcome</p><h1>Awaiting service confirmation</h1><ContextFeedback tone="info" title="No local confirmation">This client displays the future Booking and Payment outcome but does not create or confirm reservations itself.</ContextFeedback><Link className="button" to="/account/reservations" data-testid="booking-outcome-reservations-link">View reservations</Link></section>
