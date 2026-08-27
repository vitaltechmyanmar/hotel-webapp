import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { bookingClient } from '../../api/clients'
import { ContextFeedback, EmptyState, LoadingState } from '../../components/ui/AsyncFeedback'
import type { ReservationSummary } from '../../domain/models'

export const ReservationList = () => {
  const [items, setItems] = useState<ReservationSummary[] | null>(null); const [error, setError] = useState('')
  useEffect(() => { bookingClient.getReservations().then(setItems).catch(() => setError('Reservations could not be loaded.')) }, [])
  if (error) return <section className="page"><ContextFeedback tone="error" title="Reservations unavailable">{error}</ContextFeedback></section>
  if (!items) return <section className="page"><LoadingState label="Loading reservations" /></section>
  return <section className="page"><p className="eyebrow">Your stays</p><h1>Reservations</h1>{items.length ? <div className="card-grid">{items.map((item) => <article className="card" key={item.id}><h2>{item.roomName}</h2><p>{item.arrivalDate} to {item.departureDate}</p><p>Payment status: {item.paymentStatus}</p><Link to={`/account/reservations/${item.id}`} data-testid={`reservation-${item.id}-details-link`}>View stay details</Link></article>)}</div> : <EmptyState title="No reservations yet"><p>When a Booking service confirmation is available, it will appear here.</p></EmptyState>}</section>
}

export const ReservationDetail = () => {
  const { reservationId = '' } = useParams(); const [item, setItem] = useState<ReservationSummary | null | undefined>(undefined)
  useEffect(() => { bookingClient.getReservation(reservationId).then(setItem) }, [reservationId])
  if (item === undefined) return <section className="page"><LoadingState label="Loading reservation" /></section>
  if (!item) return <section className="page"><EmptyState title="Reservation not found"><Link to="/account/reservations">Return to reservations</Link></EmptyState></section>
  return <section className="page"><p className="eyebrow">Reservation {item.id}</p><h1>{item.roomName}</h1><p>{item.arrivalDate} to {item.departureDate}</p><p>Payment status: {item.paymentStatus}</p><CancellationRequestPanel reservationId={item.id} /></section>
}

export const CancellationRequestPanel = ({ reservationId }: { reservationId: string }) => {
  const [loading, setLoading] = useState(false); const [message, setMessage] = useState('')
  const request = async () => { setLoading(true); setMessage(''); try { await bookingClient.requestCancellation(reservationId) } catch (error) { setMessage(error instanceof Error ? error.message : 'Cancellation could not be requested.') } finally { setLoading(false) } }
  return <section className="card"><h2>Cancellation request</h2><p>The Booking service decides cancellation eligibility. This client will not change the reservation locally.</p>{message ? <ContextFeedback tone="warning" title="Request not completed">{message}</ContextFeedback> : null}<button type="button" onClick={() => void request()} disabled={loading} data-testid="cancellation-request-submit-button">{loading ? 'Sending request…' : 'Request cancellation'}</button></section>
}
