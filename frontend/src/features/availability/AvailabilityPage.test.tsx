import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AvailabilityPage, retryIdempotentRead, validateAvailabilityInput } from './AvailabilityPage'

describe('availability behavior', () => {
  it('validates local input before calling availability', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><AvailabilityPage /></MemoryRouter>)
    await user.click(screen.getByTestId('availability-search-submit-button'))
    expect(screen.getByText('Choose an arrival date.')).toBeInTheDocument()
    expect(screen.getByText('Choose a departure date.')).toBeInTheDocument()
    expect(validateAvailabilityInput({ arrivalDate: '2027-10-20', departureDate: '2027-10-19', guests: 0, rooms: 0 })).toHaveLength(3)
  })

  it('retries only retryable read failures within its bound', async () => {
    const operation = vi.fn().mockRejectedValueOnce(Object.assign(new Error('temporary'), { retryable: true })).mockResolvedValueOnce('ready')
    await expect(retryIdempotentRead(operation)).resolves.toBe('ready')
    expect(operation).toHaveBeenCalledTimes(2)
  })
})
