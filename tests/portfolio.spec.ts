import { expect, test } from '@playwright/test'

test.describe('Portfolio', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('shows the hero and intro', async ({ page }) => {
    await expect(page).toHaveTitle(/Haris Genjac/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Full-Stack')
    await expect(page.getByText('Haris Genjac', { exact: true })).toBeVisible()
    await expect(page.getByRole('img', { name: 'Haris Genjac' })).toBeVisible()
  })

  test('header has all section links and About is active on load', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Sections' })
    for (const label of ['About', 'Projects', 'Experience', 'Skills', 'Focus', 'Contact']) {
      await expect(nav.getByRole('link', { name: label })).toBeVisible()
    }
    await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'true')
  })

  for (const [label, id] of [
    ['Projects', 'projects'],
    ['Experience', 'experience'],
    ['Skills', 'skills'],
    ['Focus', 'focus'],
    ['Contact', 'contact'],
  ] as const) {
    test(`clicking ${label} scrolls to the section and marks it active`, async ({ page }) => {
      const nav = page.getByRole('navigation', { name: 'Sections' })
      await nav.getByRole('link', { name: label }).click()
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      await expect(page.locator(`#${id}`)).toBeInViewport()
      await expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'true')
    })
  }

  test('back-to-top button appears near the end and returns to the top', async ({ page }) => {
    const toTop = page.getByRole('link', { name: 'Back to top' }).last()
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(toTop).toBeVisible()
    await toTop.click()
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50)
  })

  test('Download CV serves the PDF', async ({ page, request }) => {
    const href = await page.getByRole('link', { name: /Download CV/ }).first().getAttribute('href')
    expect(href).toBe('/Haris_Genjac_CV.pdf')
    const res = await request.get(href!)
    expect(res.ok()).toBeTruthy()
    expect(res.headers()['content-type']).toContain('pdf')
  })

  test('contact links point to the right places', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'GitHub' }).first()).toHaveAttribute('href', 'https://github.com/harisgenjac')
    await expect(page.getByRole('link', { name: 'LinkedIn' }).first()).toHaveAttribute('href', /linkedin\.com\/in\/haris-genjac/)
    await expect(page.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:genjac.haris@gmail.com')
    await expect(page.getByRole('link', { name: 'Live demo ↗' })).toHaveAttribute('href', 'https://josvrijedi.onrender.com')
  })

  test('featured project links to its repo', async ({ page }) => {
    const code = page.locator('#projects').getByRole('link', { name: 'Code ↗' })
    await expect(code).toHaveAttribute('href', 'https://github.com/harisgenjac/foodwise')
    await expect(code).toHaveAttribute('target', '_blank')
  })

  test('featured project shows its tech chips', async ({ page }) => {
    const featured = page.locator('#projects article').first()
    for (const tag of ['React', 'Node.js', 'PostgreSQL']) {
      await expect(featured.getByText(tag, { exact: true })).toBeVisible()
    }
  })

  test('test projects link to their repos', async ({ page }) => {
    const repoButtons = page.locator('#projects').getByRole('link', { name: 'GitHub ↗' })
    await expect(repoButtons).toHaveCount(2)
    await expect(repoButtons.nth(0)).toHaveAttribute('href', 'https://github.com/harisgenjac/playwright-e2e-tests')
    await expect(repoButtons.nth(1)).toHaveAttribute('href', 'https://github.com/harisgenjac/cypress-e2e-tests')
    for (const button of await repoButtons.all()) {
      await expect(button).toHaveAttribute('target', '_blank')
    }
  })

  for (const [org, href] of [
    ['OD Have Solution', 'https://www.havesolution.ba/'],
    ['KK "BIG" Visoko', 'https://www.instagram.com/kosarkaski_klub_big/'],
  ] as const) {
    test(`experience links ${org} in a new tab`, async ({ page }) => {
      const link = page.locator('#experience').getByRole('link', { name: org, exact: true })
      await expect(link).toBeVisible()
      await expect(link).toHaveAttribute('href', href)
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', 'noreferrer')
    })
  }

  test('contact section has a LinkedIn button', async ({ page }) => {
    const contact = page.locator('#contact')
    const linkedin = contact.getByRole('link', { name: 'LinkedIn' })
    await expect(linkedin).toBeVisible()
    await expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/haris-genjac/')
    await expect(linkedin).toHaveAttribute('target', '_blank')
    await expect(contact.getByRole('link', { name: /Download CV/ })).toBeVisible()
    await expect(contact.getByRole('link', { name: 'genjac.haris@gmail.com' })).toBeVisible()
  })

  test('removed section buttons are gone', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Contact me ↗' })).toHaveCount(0)
    await expect(page.locator('#projects').getByRole('link', { name: 'GitHub ↗' })).toHaveCount(2) // only the two test-project repo buttons
  })

  test('OPEN TO WORK badge shows on desktop only', async ({ page }, testInfo) => {
    const badge = page.locator('#about').getByRole('link', { name: /OPEN TO\s*WORK/ })
    if (testInfo.project.name === 'mobile') {
      await expect(badge).toBeHidden()
    } else {
      await expect(badge).toBeVisible()
    }
  })

  test('page does not scroll sideways', async ({ page }) => {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
})
