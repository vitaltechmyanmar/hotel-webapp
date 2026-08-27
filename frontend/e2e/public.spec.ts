import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('public home presents discovery and has no automated accessibility violations', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Make space for a slower weekend.' })).toBeVisible()
  await expect(page.getByTestId('promotion-hero-cta-link')).toHaveAttribute('href', '/rooms')
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})

test('room discovery omits ineligible inventory and opens details', async ({ page }) => {
  await page.goto('/rooms')
  await expect(page.getByRole('heading', { name: 'Classic King' })).toBeVisible()
  await expect(page.getByText('Private Suite')).toHaveCount(0)
  await page.getByTestId('room-card-classic-king-details-button').click()
  await expect(page.getByRole('dialog', { name: 'Classic King' })).toBeVisible()
})

test('availability validates a blank search', async ({ page }) => {
  await page.goto('/availability')
  await page.getByTestId('availability-search-submit-button').click()
  await expect(page.getByText('Choose an arrival date.')).toBeVisible()
})

test('guest and staff route access redirects to sign-in', async ({ page }) => {
  await page.goto('/booking')
  await expect(page.getByRole('heading', { name: 'Sign in to manage your stay' })).toBeVisible()
  await page.goto('/staff')
  await expect(page.getByRole('heading', { name: 'Sign in to manage your stay' })).toBeVisible()
})
