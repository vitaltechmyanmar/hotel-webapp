import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'

describe('HomePage', () => {
  it('renders the primary promotion and keyboard-accessible discovery links', async () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: 'Make space for a slower weekend.' })).toBeInTheDocument()
    expect(screen.getByTestId('promotion-hero-cta-link')).toHaveAttribute('href', '/rooms')
    expect(screen.getByTestId('home-availability-link')).toHaveAttribute('href', '/availability')
  })
})
