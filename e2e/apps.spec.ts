import { test, expect } from '@playwright/test'
import appsData from '../src/assets/apps.json' with { type: 'json' }

test.describe('Pages Browser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('page loads with header', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('GitHub Pages Apps')
    await expect(page.getByText('Klaus Hofrichter')).toBeVisible()
    await expect(page.locator('.avatar')).toBeVisible()
  })

  test('all apps rendered', async ({ page }) => {
    const cards = page.locator('.app-card')
    await expect(cards).toHaveCount(appsData.apps.length)
  })

  test('cards show required fields', async ({ page }) => {
    const cards = page.locator('.app-card')
    const count = await cards.count()

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i)
      // Name visible
      await expect(card.locator('h2')).toBeVisible()
      // Summary visible
      await expect(card.locator('.summary')).toBeVisible()
      // Date visible
      await expect(card.locator('[data-testid="date"]')).toBeVisible()
    }
  })

  test('version shown when available', async ({ page }) => {
    const cards = page.locator('.app-card')

    for (const app of appsData.apps) {
      const card = cards.filter({ hasText: app.name }).first()
      await expect(card.locator('.version-badge')).toHaveCount(app.version === null ? 0 : 1)
    }
  })

  test('the dark mode button switches, and the choice survives a reload', async ({ page }) => {
    const html = page.locator('html')
    await expect(html).not.toHaveClass(/dark/)
    await page.getByRole('button', { name: 'Switch to dark mode' }).click()
    await expect(html).toHaveClass(/dark/)
    await page.reload()
    await expect(html).toHaveClass(/dark/)
    await page.getByRole('button', { name: 'Switch to light mode' }).click()
    await expect(html).not.toHaveClass(/dark/)
  })

  test('the avatar leads to klaushofrichter.net', async ({ page }) => {
    await expect(page.locator('.avatar-link')).toHaveAttribute('href', 'https://www.klaushofrichter.net/')
  })

  test('a sentence says what is listed, and where the other apps are', async ({ page }) => {
    const intro = page.locator('.intro')
    await expect(intro).toContainText('active apps that run on GitHub Pages')
    await expect(intro.getByRole('link')).toHaveAttribute('href', 'https://www.klaushofrichter.net/')
  })

  test('every button and link has a tooltip, also in the lightbox', async ({ page }) => {
    const without = () => page.locator('button:not([title]), a:not([title])')
    await expect(without()).toHaveCount(0)
    await page.locator('.details-toggle').click()
    await page.locator('.app-card').first().click({ position: { x: 8, y: 8 } })
    await expect(page.locator('.lightbox-card')).toBeVisible()
    await expect(without()).toHaveCount(0)
  })

  test('versions have the format YYYY.MM.DD.N', async ({ page }) => {
    for (const text of await page.locator('.app-card .version-badge').allTextContents()) {
      expect(text).toMatch(/^v\d{4}\.\d{2}\.\d{2}\.\d+$/)
    }
  })

  test('a card with a version says when that was released', async ({ page }) => {
    for (const app of appsData.apps) {
      const date = page.locator('.app-card').filter({ hasText: app.name }).first().getByTestId('date')
      await expect(date).toHaveText(app.version === null ? /^Updated / : /^Released /)
    }
  })

  test('links open in new tab', async ({ page }) => {
    const firstCard = page.locator('.app-card').first()
    const link = firstCard.locator('h2 a')
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('href', appsData.apps[0].pagesUrl)
  })

  test('GitHub repo links present', async ({ page }) => {
    const cards = page.locator('.app-card')

    for (const app of appsData.apps) {
      const card = cards.filter({ hasText: app.name }).first()
      const repoLink = card.locator('.repo-link')
      await expect(repoLink).toHaveAttribute('href', app.repoUrl)
    }
  })

  test('responsive: mobile shows single column', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    const list = page.locator('.app-list')
    const listBox = await list.boundingBox()
    const firstCard = page.locator('.app-card').first()
    const cardBox = await firstCard.boundingBox()

    // Card should be nearly full width of the list
    expect(cardBox!.width).toBeGreaterThan(listBox!.width * 0.9)
  })

  test('responsive: desktop shows multiple columns', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    const cards = page.locator('.app-card')
    const firstBox = await cards.nth(0).boundingBox()
    const secondBox = await cards.nth(1).boundingBox()

    // Cards should be side by side (same y position)
    expect(firstBox!.y).toBe(secondBox!.y)
  })

  test('sorted by date descending', async ({ page }) => {
    const firstCardName = await page.locator('.app-card').first().locator('h2').textContent()
    expect(firstCardName?.trim()).toBe(appsData.apps[0].name)
  })
})
