import { test, expect } from '@playwright/test'

test('loads the app and exposes WebGL', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#root')).toBeVisible()

  const webgl = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    return Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'),
    )
  })
  expect(webgl).toBeTruthy()
})
