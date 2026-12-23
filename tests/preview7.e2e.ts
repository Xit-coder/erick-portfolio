import { expect, test } from '@playwright/test'

for (const mobile of [true, false]) {
  test('catálogo revela a descrição dentro da prévia por ' + (mobile ? 'toque' : 'teclado'), async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      baseURL, hasTouch: mobile, reducedMotion: mobile ? 'reduce' : 'no-preference',
      viewport: mobile ? { width: 360, height: 800 } : { width: 1366, height: 850 },
    })
    try {
      const page = await context.newPage()
      await page.goto('/#estudio')
      const studio = page.locator('#estudio')
      await studio.getByLabel('Segmento', { exact: true }).selectOption('fotografia')
      await studio.getByLabel('Tipo de site').selectOption('catalogo')
      if (mobile) await studio.getByText('Prévia', { exact: true }).first().tap()
      const products = studio.locator('.sp-products')
      const first = products.getByRole('button', { name: /Primeira luz/ })
      const description = products.getByRole('status')
      const outer = page.locator('.window-content')
      const top = await outer.evaluate(el => el.scrollTop)
      if (mobile) await first.tap()
      else await first.press('Enter')
      await expect(first).toBeFocused()
      await expect(description).toContainText('Os primeiros raios')
      await expect(description).toBeInViewport({ratio: .99})
      await expect(first).toBeInViewport()
      if (mobile) {
        await expect(products.locator('button + [role=status] + button')).toContainText('Água quieta')
      }
      expect(await outer.evaluate(el => el.scrollTop)).toBe(top)
      await first.press('Enter')
      await expect(description).toHaveCount(0)
    } finally {
      await context.close()
    }
  })
}

test('maximizar mantém o item de catálogo visível sem desfazer a rolagem do visitante', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 850 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#estudio')
  const studio = page.locator('#estudio')
  await studio.getByLabel('Segmento', { exact: true }).selectOption('fotografia')
  await studio.getByLabel('Tipo de site').selectOption('catalogo')
  const preview = studio.locator('[data-preview]')
  const description = preview.locator('.sp-products [role=status]')
  await preview.getByRole('button', { name: /Travessia/ }).click()
  await expect(description).toBeInViewport({ ratio: .99 })
  const width = await preview.evaluate(el => el.clientWidth)
  await page.getByRole('button', { name: 'Maximizar janela' }).click()
  await expect.poll(() => preview.evaluate(el => el.clientWidth)).toBeGreaterThan(width)
  await expect(description).toBeInViewport({ ratio: .99 })
  await preview.evaluate(el => { el.scrollTop = el.scrollHeight })
  await expect(description).not.toBeInViewport()
  await page.getByRole('button', { name: 'Restaurar tamanho' }).click()
  await expect.poll(() => preview.evaluate(el => el.clientWidth)).toBe(width)
  await expect(description).not.toBeInViewport()
  await expect(preview.locator('.sp-foot')).toBeInViewport()
})
