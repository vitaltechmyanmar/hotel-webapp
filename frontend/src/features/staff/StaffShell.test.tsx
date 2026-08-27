import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { identityClient } from '../../api/clients'
import { SessionContextProvider } from '../auth/SessionContext'
import { StaffAppShell, StaffPageSkeleton } from './StaffShell'

describe('StaffAppShell', () => {
  it('renders navigation and skeleton content without operations workflows', async () => {
    vi.spyOn(identityClient, 'getActor').mockResolvedValueOnce({ id: 'staff-1', name: 'Ari', roles: ['administrator'] })
    render(<MemoryRouter><SessionContextProvider><StaffAppShell><StaffPageSkeleton /></StaffAppShell></SessionContextProvider></MemoryRouter>)
    expect(await screen.findByText('Workflow coming soon')).toBeInTheDocument()
    expect(await screen.findByTestId('staff-navigation-overview-link')).toBeInTheDocument()
  })
})
