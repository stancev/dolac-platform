import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('can open homepage and navigate to places', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveURL(/\/sr\/?$/)

    const navigation = page.getByRole('navigation', {
      name: 'Glavna navigacija',
    })

    await navigation.getByRole('link', { name: 'Mesta', exact: true }).click()

    await expect(page).toHaveURL(/\/sr\/mesta\/?$/)

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Mesta koja oblikuju ovaj kraj',
      }),
    ).toBeVisible()
  })
})
