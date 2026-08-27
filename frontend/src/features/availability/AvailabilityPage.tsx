import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { bookingClient } from '../../api/clients'
import { ContextFeedback, EmptyState, LoadingState } from '../../components/ui/AsyncFeedback'
import type { AvailabilitySearchInput, BookableOption, FieldIssue, KnownOutcomeError } from '../../domain/models'

const initialInput: AvailabilitySearchInput = { arrivalDate: '', departureDate: '', guests: 1, rooms: 1 }

export const validateAvailabilityInput = (input: AvailabilitySearchInput): FieldIssue[] => {
  const issues: FieldIssue[] = []
  if (!input.arrivalDate) issues.push({ field: 'arrivalDate', message: 'Choose an arrival date.' })
  if (!input.departureDate) issues.push({ field: 'departureDate', message: 'Choose a departure date.' })
  if (input.arrivalDate && input.departureDate && input.departureDate <= input.arrivalDate) issues.push({ field: 'departureDate', message: 'Departure must be after arrival.' })
  if (!Number.isInteger(input.guests) || input.guests < 1) issues.push({ field: 'guests', message: 'Enter at least one guest.' })
  if (!Number.isInteger(input.rooms) || input.rooms < 1) issues.push({ field: 'rooms', message: 'Enter at least one room.' })
  return issues
}

export const retryIdempotentRead = async <T,>(operation: () => Promise<T>, attempts = 2): Promise<T> => {
  let lastError: unknown
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try { return await operation() } catch (error) {
      lastError = error
      if ((error as KnownOutcomeError).retryable === false || attempt === attempts - 1) throw error
    }
  }
  throw lastError
}

export const AvailabilityPage = () => {
  const [input, setInput] = useState(initialInput)
  const [issues, setIssues] = useState<FieldIssue[]>([])
  const [results, setResults] = useState<BookableOption[] | null>(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const update = <K extends keyof AvailabilitySearchInput>(field: K, value: AvailabilitySearchInput[K]) => setInput((current) => ({ ...current, [field]: value }))

  const search = async () => {
    const nextIssues = validateAvailabilityInput(input)
    setIssues(nextIssues); setMessage(''); setResults(null)
    if (nextIssues.length) return
    setLoading(true)
    try { setResults(await retryIdempotentRead(() => bookingClient.searchAvailability(input))) }
    catch { setMessage('Availability could not be checked. Your search details are still available to try again.') }
    finally { setLoading(false) }
  }

  return <section className="page" aria-labelledby="availability-heading"><p className="eyebrow">Availability</p><h1 id="availability-heading">Check dates and room options</h1><AvailabilitySearchForm input={input} issues={issues} loading={loading} onChange={update} onSubmit={search} />
    {message ? <ContextFeedback tone="error" title="Search unavailable">{message}</ContextFeedback> : null}
    {loading ? <LoadingState label="Checking available options" /> : null}
    {results?.length === 0 ? <EmptyState title="No options for this search"><p>Adjust your dates, room count, or party size and try again.</p></EmptyState> : null}
    {results?.length ? <SearchResults options={results} onSelect={(option) => navigate('/booking', { state: { option, input } })} /> : null}
  </section>
}

export const AvailabilitySearchForm = ({ input, issues, loading, onChange, onSubmit }: { input: AvailabilitySearchInput; issues: FieldIssue[]; loading: boolean; onChange: <K extends keyof AvailabilitySearchInput>(field: K, value: AvailabilitySearchInput[K]) => void; onSubmit: () => void }) => {
  const issueFor = (field: FieldIssue['field']) => issues.find((issue) => issue.field === field)?.message
  return <form onSubmit={(event) => { event.preventDefault(); onSubmit() }} noValidate data-testid="availability-search-form"><div className="card-grid"><Field label="Arrival date" id="arrival-date" error={issueFor('arrivalDate')}><input id="arrival-date" type="date" value={input.arrivalDate} onChange={(event) => onChange('arrivalDate', event.target.value)} aria-invalid={Boolean(issueFor('arrivalDate'))} data-testid="availability-arrival-date-input" /></Field><Field label="Departure date" id="departure-date" error={issueFor('departureDate')}><input id="departure-date" type="date" value={input.departureDate} onChange={(event) => onChange('departureDate', event.target.value)} aria-invalid={Boolean(issueFor('departureDate'))} data-testid="availability-departure-date-input" /></Field><Field label="Guests" id="guests" error={issueFor('guests')}><input id="guests" type="number" min="1" value={input.guests} onChange={(event) => onChange('guests', Number(event.target.value))} aria-invalid={Boolean(issueFor('guests'))} data-testid="availability-guests-input" /></Field><Field label="Rooms" id="rooms" error={issueFor('rooms')}><input id="rooms" type="number" min="1" value={input.rooms} onChange={(event) => onChange('rooms', Number(event.target.value))} aria-invalid={Boolean(issueFor('rooms'))} data-testid="availability-rooms-input" /></Field></div><button type="submit" disabled={loading} data-testid="availability-search-submit-button">{loading ? 'Checking…' : 'Check availability'}</button></form>
}

const Field = ({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) => <div className="field"><label htmlFor={id}>{label}</label>{children}{error ? <p className="field-error" id={`${id}-error`}>{error}</p> : null}</div>

export const SearchResults = ({ options, onSelect }: { options: BookableOption[]; onSelect: (option: BookableOption) => void }) => <section aria-labelledby="rate-options-heading"><h2 id="rate-options-heading">Available rate options</h2><div className="card-grid">{options.map((option) => <RateOptionCard key={option.id} option={option} onSelect={() => onSelect(option)} />)}</div></section>
export const RateOptionCard = ({ option, onSelect }: { option: BookableOption; onSelect: () => void }) => <article className="card"><h3>{option.roomName}</h3><p><strong>{option.rateName}</strong></p><p>{option.priceContext}</p><p>{option.terms}</p><button type="button" onClick={onSelect} data-testid={`rate-option-${option.id}-select-button`}>Continue with this rate</button></article>
