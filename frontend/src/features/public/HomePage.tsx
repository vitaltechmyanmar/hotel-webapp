import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { catalogClient } from '../../api/clients'
import type { HotelHighlight, Promotion, Room } from '../../domain/models'
import { highlights } from '../../api/fixtures'
import { ContextFeedback, LoadingState } from '../../components/ui/AsyncFeedback'

export const HomePage = () => {
  const [promotions, setPromotions] = useState<Promotion[]>([])
  const [rooms, setRooms] = useState<Room[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([catalogClient.getPromotions(), catalogClient.getRooms()])
      .then(([loadedPromotions, loadedRooms]) => { setPromotions(loadedPromotions); setRooms(loadedRooms.filter((room) => room.publicSaleEligible).slice(0, 2)) })
      .catch(() => setError('Hotel content is temporarily unavailable. Please try again shortly.'))
  }, [])

  if (error) return <section className="page"><ContextFeedback tone="error" title="Content unavailable">{error}</ContextFeedback></section>
  if (!promotions.length) return <section className="page"><LoadingState label="Loading hotel details" /></section>

  return <>
    {promotions.map((promotion) => <PromotionHero key={promotion.id} promotion={promotion} />)}
    <HotelHighlights highlights={highlights} />
    <RoomTeaser rooms={rooms} />
    <section className="section"><h2>Plan your stay</h2><p>Search dates and party details when you are ready to see currently offered rates.</p><Link className="button" to="/availability" data-testid="home-availability-link">Check availability</Link></section>
  </>
}

export const PromotionHero = ({ promotion }: { promotion: Promotion }) => <section className="hero"><div className="hero__inner"><p className="eyebrow">{promotion.eyebrow}</p><h1>{promotion.title}</h1><p>{promotion.description}</p><Link className="button" to={promotion.actionPath} data-testid="promotion-hero-cta-link">{promotion.actionLabel}</Link></div></section>

export const HotelHighlights = ({ highlights: items }: { highlights: HotelHighlight[] }) => <section className="section" aria-labelledby="hotel-highlights"><h2 id="hotel-highlights">Stay on your own terms</h2><div className="card-grid">{items.map((item) => <article className="card" key={item.title}><p aria-hidden="true" className="eyebrow">{item.icon}</p><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>

export const RoomTeaser = ({ rooms }: { rooms: Room[] }) => <section className="section" aria-labelledby="room-teaser-heading"><div className="inline-actions"><div><h2 id="room-teaser-heading">Find a room that fits</h2><p>Simple, comfortable rooms for working trips and slower weekends.</p></div><Link className="button button--quiet" to="/rooms" data-testid="room-teaser-all-rooms-link">View all rooms</Link></div><div className="card-grid">{rooms.map((room) => <article className="card" key={room.id}><img src={room.imageUrl} alt={room.imageAlt} loading="lazy"/><h3>{room.name}</h3><p>{room.description}</p><p><strong>{room.priceContext}</strong></p><Link to="/rooms" data-testid={`room-teaser-${room.id}-link`}>Explore {room.name}</Link></article>)}</div></section>
