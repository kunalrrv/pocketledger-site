import { test, expect } from '@playwright/test'

test('landing page renders the hero and headline', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/PocketLedger/)
  await expect(page.getByRole('heading', { name: /Know where every rupee goes/i })).toBeVisible()
})

test('all product screenshots load', async ({ page }) => {
  await page.goto('/')
  for (const img of await page.locator('img').all()) {
    await expect(img).toHaveJSProperty('naturalWidth', (await img.evaluate((el) => el.naturalWidth)), { timeout: 10_000 })
  }
})

test('nav links scroll to their sections', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Screenshots' }).click()
  await expect(page.locator('#screenshots')).toBeInViewport()
  await page.getByRole('link', { name: 'Features' }).click()
  await expect(page.locator('#features')).toBeInViewport()
})

test('the page is mobile responsive (no horizontal overflow)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(1)
})
