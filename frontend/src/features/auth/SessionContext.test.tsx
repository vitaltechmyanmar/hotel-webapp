import { render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { ProtectedRoute, safeDestination, SessionContextProvider } from './SessionContext'

const LocationProbe = () => <p>{useLocation().pathname}</p>

describe('session navigation', () => {
  it('allows safe same-origin intended paths only', () => {
    expect(safeDestination('/booking')).toBe('/booking')
    expect(safeDestination('//untrusted.example')).toBe('/account/reservations')
  })

  it('redirects a guest route when no session is present', async () => {
    render(<MemoryRouter initialEntries={['/booking']}><SessionContextProvider><ProtectedRoute roles={['guest']}><p>Protected</p></ProtectedRoute><LocationProbe /></SessionContextProvider></MemoryRouter>)
    expect(await screen.findByText('/sign-in')).toBeInTheDocument()
  })
})
