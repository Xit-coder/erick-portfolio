import { test, expect } from '@playwright/test'

test('a proximidade e a perspectiva não movem os alvos e param com a pausa', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 850 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#projetos')
  await expect(page.locator('.desktop')).toHaveAttribute('data-motion', 'on')
  const shortcut = page.locator('.shortcuts a').first()
  const rect = (await shortcut.boundingBox())!
  await page.mouse.move(rect.x + rect.width + 8, rect.y + rect.height / 2)
  await expect.poll(() => shortcut.evaluate(el => parseFloat((el as HTMLElement).style.getPropertyValue('--near')))).toBeGreaterThan(0)
  expect(await shortcut.boundingBox()).toEqual(rect)
  const link = page.locator('.preview-image')
  await link.hover({ position: { x: 25, y: 25 } })
  const tilt = () => link.evaluate(el => (el as HTMLElement).style.getPropertyValue('--tilt-y'))
  await expect.poll(tilt).toMatch(/^-/)
  await page.getByRole('button', { name: 'Pausar animação' }).click()
  await link.hover({ position: { x: 25, y: 25 } })
  await expect.poll(tilt).toBe('')
  await expect(link.locator('img')).toHaveCSS('transform', 'none')
})
