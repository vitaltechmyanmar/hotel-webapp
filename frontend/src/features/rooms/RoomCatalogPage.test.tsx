import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { RoomCatalogPage } from './RoomCatalogPage'

describe('RoomCatalogPage', () => {
  it('shows eligible rooms and omits the private suite', async () => {
    const user = userEvent.setup()
    render(<RoomCatalogPage />)
    expect(await screen.findByRole('heading', { name: 'Classic King' })).toBeInTheDocument()
    expect(screen.queryByText('Private Suite')).not.toBeInTheDocument()
    await user.click(screen.getByTestId('room-card-classic-king-details-button'))
    expect(screen.getByRole('dialog', { name: 'Classic King' })).toBeInTheDocument()
  })
})
