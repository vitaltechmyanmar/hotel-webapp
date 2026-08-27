import { useEffect, useMemo, useState } from 'react'
import { catalogClient } from '../../api/clients'
import { Dialog } from '../../components/ui/Dialog'
import { ContextFeedback, EmptyState, LoadingState } from '../../components/ui/AsyncFeedback'
import type { Room } from '../../domain/models'

export const RoomCatalogPage = () => {
  const [rooms, setRooms] = useState<Room[]>([])
  const [minimumCapacity, setMinimumCapacity] = useState(1)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [error, setError] = useState('')

  useEffect(() => { catalogClient.getRooms().then((items) => setRooms(items.filter((item) => item.publicSaleEligible))).catch(() => setError('Rooms could not be loaded. Please try again.')) }, [])
  const filteredRooms = useMemo(() => rooms.filter((room) => room.capacity >= minimumCapacity), [minimumCapacity, rooms])

  return <section className="page" aria-labelledby="rooms-heading"><p className="eyebrow">Room discovery</p><h1 id="rooms-heading">Rooms designed for easy stays</h1><p>Browse our current online room collection. Availability and final rates are confirmed by a later search.</p>
    <RoomFilter value={minimumCapacity} onChange={setMinimumCapacity} />
    {error ? <ContextFeedback tone="error" title="Rooms unavailable">{error}</ContextFeedback> : !rooms.length ? <LoadingState label="Loading rooms" /> : !filteredRooms.length ? <EmptyState title="No rooms match this capacity"><p>Try a lower guest capacity or check availability for tailored options.</p></EmptyState> : <div className="card-grid">{filteredRooms.map((room) => <RoomCard key={room.id} room={room} onInspect={() => setSelectedRoom(room)} />)}</div>}
    {selectedRoom ? <RoomDetailPanel room={selectedRoom} onClose={() => setSelectedRoom(null)} /> : null}
  </section>
}

export const RoomFilter = ({ value, onChange }: { value: number; onChange: (capacity: number) => void }) => <div className="field" style={{ maxWidth: '18rem' }}><label htmlFor="room-capacity">Guests in your party</label><select id="room-capacity" value={value} onChange={(event) => onChange(Number(event.target.value))} data-testid="room-filter-capacity-select"><option value={1}>At least 1 guest</option><option value={2}>At least 2 guests</option><option value={3}>At least 3 guests</option></select></div>

export const RoomCard = ({ room, onInspect }: { room: Room; onInspect: () => void }) => <article className="card"><img src={room.imageUrl} alt={room.imageAlt} loading="lazy"/><h2>{room.name}</h2><p>{room.description}</p><p><strong>Up to {room.capacity} guests</strong></p><p>{room.priceContext}</p><button type="button" onClick={onInspect} data-testid={`room-card-${room.id}-details-button`}>View details</button></article>

export const RoomDetailPanel = ({ room, onClose }: { room: Room; onClose: () => void }) => <Dialog title={room.name} onClose={onClose}><img src={room.imageUrl} alt={room.imageAlt} className="detail-image"/><p>{room.description}</p><p><strong>Capacity:</strong> Up to {room.capacity} guests</p><p><strong>Price context:</strong> {room.priceContext}</p><h3>Amenities</h3><ul>{room.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}</ul></Dialog>
