// End-to-end QA for the production build. Run `npm run build` first, then `npm test`.
// Serves dist/ the way static hosts do (directory index.html, 404.html with a
// real 404 status for unknown paths) and drives it with Playwright + axe-core.
import { readFile, stat } from 'node:fs/promises'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import AxeBuilder from '@axe-core/playwright'
import { chromium } from 'playwright'

import { HOME_META, NOT_FOUND_META, PAGES } from '../src/data/site.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const WIDTHS = [320, 375, 390, 768, 1024, 1280, 1440]
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml' }

async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0])
  for (const candidate of [clean, path.posix.join(clean, 'index.html')]) {
    const file = path.join(dist, candidate)
    if (!file.startsWith(dist)) return null
    try {
      if ((await stat(file)).isFile()) return file
    } catch {
      // try next candidate
    }
  }
  return null
}

const server = http.createServer(async (req, res) => {
  const file = await resolveFile(req.url)
  const target = file ?? path.join(dist, '404.html')
  res.writeHead(file ? 200 : 404, { 'Content-Type': TYPES[path.extname(target)] ?? 'application/octet-stream' })
  res.end(await readFile(target))
})
await new Promise((r) => server.listen(4180, r))
const BASE = 'http://localhost:4180'

const results = []
const check = (name, pass, detail = '') => {
  results.push({ name, pass, detail })
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`)
}

const browser = await chromium.launch()
const SKIP_POPUP = () => sessionStorage.setItem('aus-donate-popup-seen', '1')
const newPage = async (opts = {}, { popup = false } = {}) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts })
  if (!popup) await context.addInitScript(SKIP_POPUP)
  const page = await context.newPage()
  page.errors = []
  page.on('console', (m) => {
    // The 404 page's own document is intentionally served with HTTP 404.
    if (m.type() !== 'error') return
    if (m.text().includes('status of 404') && m.location().url === page.url()) return
    page.errors.push(m.text())
  })
  page.on('pageerror', (e) => page.errors.push(e.message))
  return page
}
const metaOf = (html, attr, key) => html.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))?.[1]?.replace(/&amp;/g, '&')

try {
  // 1. HTTP status and initial (pre-JavaScript) metadata for every route
  const routes = [
    { path: '/', status: 200, meta: HOME_META },
    ...PAGES.map((p) => ({ path: p.path, status: 200, meta: p.meta })),
    { path: '/this-page-does-not-exist', status: 404, meta: NOT_FOUND_META },
  ]
  for (const route of routes) {
    const res = await fetch(BASE + route.path)
    const html = await res.text()
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1].replace(/&amp;/g, '&')
    check(
      `HTTP ${route.path}`,
      res.status === route.status && title === route.meta.title && metaOf(html, 'name', 'description') === route.meta.description && metaOf(html, 'name', 'robots') === route.meta.robots,
      `status ${res.status}, title "${title}", robots "${metaOf(html, 'name', 'robots')}"`,
    )
  }

  for (const asset of ['/favicon.ico', '/favicon-32.png', '/apple-touch-icon.png', '/site.webmanifest', '/robots.txt', '/images/aus-foundation-social-preview.jpg']) {
    const res = await fetch(BASE + asset)
    check(`asset ${asset}`, res.status === 200 && res.headers.get('content-type') !== 'text/html', `status ${res.status}`)
  }

  // 2. Rendered routes: heading, title, robots, console errors, broken images, overflow at every width
  const rendered = [
    { path: '/', h1: 'A More Inclusive World Starts With Every Child.', meta: HOME_META },
    ...[
      ['/about', 'Building a Canada Where Every Child Belongs.'],
      ['/programs', 'Opportunities That Help Every Child Thrive.'],
      ['/impact', 'Belonging Can Change a Child’s World.'],
      ['/get-involved', 'Help Create More Possibilities.'],
      ['/contact', 'Let’s Create a More Inclusive Future.'],
      ['/donate', 'Your Support Helps Every Child Belong.'],
      ['/privacy-policy', 'Privacy Policy'],
      ['/terms', 'Terms of Use'],
      ['/accessibility', 'Accessibility Statement'],
    ].map(([path, h1]) => ({ path, h1, meta: PAGES.find((p) => p.path === path).meta })),
    { path: '/missing-page', h1: 'Looks Like This Page Took a Different Path.', meta: NOT_FOUND_META },
  ]
  for (const route of rendered) {
    for (const width of WIDTHS) {
      const page = await newPage({ viewport: { width, height: 900 } })
      await page.goto(BASE + route.path, { waitUntil: 'networkidle' })
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 40))
        }
      })
      await page.waitForLoadState('networkidle')
      const info = await page.evaluate(() => ({
        h1: document.querySelector('h1')?.textContent.trim(),
        title: document.title,
        robots: document.querySelector('meta[name="robots"]')?.content,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
        offscreen: [...document.querySelectorAll('main a, main button, header a, header button, footer a')]
          .filter((el) => el.offsetParent && (el.getBoundingClientRect().right > window.innerWidth + 1 || el.getBoundingClientRect().left < -1))
          .map((el) => el.textContent.trim()),
      }))
      const ok = info.h1 === route.h1 && info.title === route.meta.title && info.robots === route.meta.robots && info.overflow <= 0 && !info.broken.length && !info.offscreen.length && !page.errors.length
      check(`render ${route.path} @${width}px`, ok, ok ? '' : JSON.stringify({ ...info, errors: page.errors }))
      await page.close()
    }
  }

  // 3. Every internal link on the homepage resolves to a known route or in-page target
  {
    const page = await newPage()
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    const links = await page.evaluate(() =>
      [...document.querySelectorAll('a[href]')].map((a) => ({ href: a.getAttribute('href'), text: a.textContent.trim() || a.getAttribute('aria-label') })),
    )
    const known = new Set(['/', ...PAGES.map((p) => p.path)])
    const ids = await page.evaluate(() => [...document.querySelectorAll('[id]')].map((e) => e.id))
    const bad = links.filter(({ href }) => {
      if (/^https?:|^mailto:|^tel:/.test(href)) return false
      const [p, hash] = href.split('#')
      if (href.startsWith('#')) return !ids.includes(hash)
      return !known.has(p || '/') || (hash && p === '/' && !ids.includes(hash))
    })
    const empty = links.filter((l) => !l.href || l.href === '#' || !l.text)
    check(`homepage links valid (${links.length} links)`, !bad.length && !empty.length, JSON.stringify({ bad, empty }))
    await page.close()
  }

  // 4. Header: desktop nav vs hamburger, logo link, hero CTAs
  {
    const page = await newPage({ viewport: { width: 1280, height: 900 } })
    await page.goto(BASE + '/about', { waitUntil: 'networkidle' })
    check('desktop nav visible @1280, toggle hidden', (await page.locator('.site-nav').isVisible()) && !(await page.locator('.menu-toggle').isVisible()))
    check('active nav item marked aria-current', (await page.locator('.site-nav [aria-current="page"]').textContent()) === 'About Us')
    await page.getByRole('link', { name: 'AUS Foundation home' }).click()
    await page.waitForURL(BASE + '/')
    await page.locator('h1', { hasText: 'A More Inclusive' }).waitFor({ timeout: 3000 }).catch(() => {})
    check('logo links to homepage', (await page.locator('h1').textContent()).startsWith('A More Inclusive'))
    await page.locator('.hero').getByRole('link', { name: 'Support Our Mission' }).click()
    // Smooth scrolling takes longer on a long page: wait for arrival, not a fixed time.
    const inView = await page
      .waitForFunction(
        () => {
          const r = document.getElementById('support').getBoundingClientRect()
          return r.top < window.innerHeight * 0.5 && r.bottom > 0
        },
        null,
        { timeout: 4000 },
      )
      .then(() => true)
      .catch(() => false)
    check('hero "Support Our Mission" scrolls to support section', page.url().endsWith('/#support') && inView, page.url())
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.getByRole('link', { name: 'Discover Our Mission' }).click()
    await page.waitForTimeout(800)
    check('hero "Discover Our Mission" goes to about section', page.url().endsWith('/#about'))
    await page.close()

    const tablet = await newPage({ viewport: { width: 1024, height: 900 } })
    await tablet.goto(BASE + '/', { waitUntil: 'networkidle' })
    check('hamburger shown @1024 (no nav overflow)', (await tablet.locator('.menu-toggle').isVisible()) && !(await tablet.locator('.site-nav').isVisible()))
    await tablet.close()
  }

  // 5. Mobile menu behaviour
  for (const width of [320, 375, 390, 768]) {
    const page = await newPage({ viewport: { width, height: 800 } })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    const toggle = page.locator('.menu-toggle')
    const steps = []
    steps.push((await toggle.getAttribute('aria-expanded')) === 'false')
    steps.push((await toggle.getAttribute('aria-controls')) === 'mobile-menu')
    await toggle.click()
    await page.waitForTimeout(400) // open animation
    steps.push((await toggle.getAttribute('aria-expanded')) === 'true')
    steps.push(await page.locator('#mobile-menu').isVisible())
    steps.push(await page.evaluate(() => document.activeElement?.closest('#mobile-menu') !== null))
    steps.push(await page.evaluate(() => getComputedStyle(document.body).overflow === 'hidden' && document.querySelector('main').inert))
    const menuFits = await page.evaluate(() => {
      const r = document.querySelector('#mobile-menu').getBoundingClientRect()
      const last = [...document.querySelectorAll('#mobile-menu a')].at(-1).getBoundingClientRect()
      // Panel must cover the viewport below the header and show every link
      return r.right <= window.innerWidth && Math.abs(r.bottom - window.innerHeight) < 2 && r.height > window.innerHeight / 2 &&
        last.height > 0 && document.documentElement.scrollWidth <= window.innerWidth
    })
    steps.push(menuFits)
    // Tab never leaves the header while open
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab')
    steps.push(await page.evaluate(() => !!document.activeElement?.closest('.site-header')))
    await page.keyboard.press('Escape')
    steps.push(!(await page.locator('#mobile-menu').isVisible()))
    steps.push(await page.evaluate(() => document.activeElement?.classList.contains('menu-toggle')))
    await toggle.click()
    await page.locator('#mobile-menu').getByRole('link', { name: 'Our Impact' }).click()
    await page.waitForURL(BASE + '/impact')
    await page.locator('h1', { hasText: 'Belonging Can Change' }).waitFor({ timeout: 3000 }).catch(() => {})
    steps.push(!(await page.locator('#mobile-menu').isVisible()))
    steps.push((await page.locator('h1').textContent()) === 'Belonging Can Change a Child’s World.')
    steps.push(await page.evaluate(() => getComputedStyle(document.body).overflow !== 'hidden'))
    check(`mobile menu @${width}px`, steps.every(Boolean), steps.map((s) => (s ? 1 : 0)).join(''))
    await page.close()
  }

  // 6. Contact form validation, spam guard and honest status
  {
    const page = await newPage({ viewport: { width: 390, height: 900 } })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    const form = page.locator('form.contact-form')
    await form.getByRole('button', { name: 'Send Message' }).click()
    const errors = await form.locator('.form-field__error').allTextContents()
    const focusedName = await page.evaluate(() => document.activeElement?.name)
    const invalid = await form.locator('[aria-invalid="true"]').count()
    check('form: empty submit shows field errors and focuses first field', errors.length === 3 && focusedName === 'name' && invalid === 3, `${errors.length} errors, focus ${focusedName}`)
    await form.getByLabel('Name').fill('Test Person')
    await form.getByLabel('Email').fill('not-an-email')
    await form.getByLabel('Message').fill('Hello there, testing.')
    await form.getByRole('button', { name: 'Send Message' }).click()
    check('form: invalid email rejected', (await form.locator('.form-field__error').allTextContents()).some((t) => t.includes('valid email')))
    await form.getByLabel('Email').fill('person@example.org')
    await page.waitForTimeout(3100)
    await form.getByRole('button', { name: 'Send Message' }).click()
    const status = await form.locator('[role="status"]').textContent()
    const kept = await form.getByLabel('Message').inputValue()
    check('form: no endpoint gives honest "not sent" status and keeps data', status.includes('has not been sent') && kept === 'Hello there, testing.', status)
    await page.close()
  }

  // 6b. Redesign checks: hero fits one screen, animated content always ends visible,
  //     GSAP cleans up across navigation, share action reports honestly
  for (const [w, h] of [[1280, 720], [1366, 657], [1440, 900], [1920, 1080]]) {
    const page = await newPage({ viewport: { width: w, height: h } })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(2000)
    const fit = await page.evaluate(() => {
      const bottoms = ['.hero__title', '.hero__text', '.hero__actions', '.hero__visual'].map(
        (s) => document.querySelector(s).getBoundingClientRect().bottom,
      )
      return { max: Math.max(...bottoms), hero: document.querySelector('.hero').getBoundingClientRect().bottom, vh: innerHeight }
    })
    check(`hero fits one viewport @${w}x${h}`, fit.max <= fit.vh && fit.hero <= fit.vh + 0.5, JSON.stringify(fit))
    await page.close()
  }
  {
    const page = await newPage({ viewport: { width: 1280, height: 800 } })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 300) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 80))
      }
    })
    await page.waitForTimeout(1600)
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('[data-reveal], [data-reveal-stagger] > *, [data-reveal-media]')]
        .filter((el) => getComputedStyle(el).visibility === 'hidden' || Number(getComputedStyle(el).opacity) < 0.99)
        .map((el) => el.className || el.tagName),
    )
    check('animations: every revealed element ends fully visible', hidden.length === 0, hidden.join(', '))

    await page.goto(BASE + '/#support', { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    const supportVisible = await page.evaluate(() => {
      const card = document.querySelector('.involve__support')
      const r = card.getBoundingClientRect()
      return Number(getComputedStyle(card).opacity) > 0.99 && r.top < innerHeight && r.bottom > 0
    })
    check('deep link to #support shows its content', supportVisible)

    await page.getByRole('link', { name: 'About Us' }).first().click()
    await page.waitForURL(BASE + '/about')
    await page.getByRole('link', { name: 'AUS Foundation home' }).click()
    await page.waitForURL(BASE + '/')
    await page.waitForTimeout(1500)
    const splitOk = await page.evaluate(() => document.querySelectorAll('.hero__title').length === 1 && !!document.querySelector('.hero__title').textContent.trim())
    check('GSAP: no errors after leaving and returning to the homepage', !page.errors.length && splitOk, page.errors.join(' | '))
    await page.close()
  }
  {
    const page = await newPage({ viewport: { width: 1280, height: 900 } })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    let found = false
    for (let i = 0; i < 120 && !found; i++) {
      await page.keyboard.press('Tab')
      found = await page.evaluate(() => document.activeElement?.closest('form.contact-form') && document.activeElement.name === 'name')
    }
    await page.waitForTimeout(1200) // smooth scroll to the focused field
    const reached = !found
      ? 'not reached'
      : await page.evaluate(() => {
        const el = document.activeElement
        let n = el
        while (n && n !== document.body) {
          if (Number(getComputedStyle(n).opacity) < 0.99) return 'transparent'
          n = n.parentElement
        }
        const r = el.getBoundingClientRect()
        return r.top >= 0 && r.bottom <= innerHeight ? 'visible' : 'offscreen'
      })
    check('keyboard: Tab reaches the contact form and it is visible', reached === 'visible', String(reached))
    await page.close()
  }
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] })
    await context.addInitScript(SKIP_POPUP)
    const page = await context.newPage()
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.evaluate(() => { delete Navigator.prototype.share })
    await page.getByRole('button', { name: 'Share our work' }).click()
    const toast = page.locator('.toast-region .toast')
    await toast.first().waitFor({ timeout: 3000 }).catch(() => {})
    const status = (await toast.allTextContents()).join(' ')
    const clip = await page.evaluate(() => navigator.clipboard.readText())
    const live = await page.locator('.toast-region').getAttribute('aria-live')
    check('share: copies the link and announces it in a live-region toast', status.includes('Link copied') && clip === BASE + '/' && live === 'polite', `${status} / ${clip}`)
    await context.close()
  }

  // 6c. Donate Now popup and calls to action
  {
    const page = await newPage({ viewport: { width: 1280, height: 900 } }, { popup: true })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(4000)
    const earlyOpen = await page.locator('dialog.donate-popup[open]').count()
    await page.locator('dialog.donate-popup[open]').waitFor({ timeout: 3000 }).catch(() => {})
    const opened = await page.locator('dialog.donate-popup[open]').count()
    const named = await page.getByRole('dialog', { name: 'Help a Child Find Their Place.' }).isVisible()
    check('popup: opens about 5 seconds after arrival (not before), named dialog', earlyOpen === 0 && opened === 1 && named)

    // A native modal makes the page behind it inert. Tab cycles through the
    // dialog's controls and may pass through the browser's own toolbar (seen
    // here as <body>), but must never reach page content behind the dialog.
    let trapped = true
    let visitedControls = new Set()
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab')
      const where = await page.evaluate(() => {
        const el = document.activeElement
        if (el?.closest('dialog.donate-popup')) return el.className || el.tagName
        return el === document.body || !el ? 'browser' : 'PAGE'
      })
      if (where === 'PAGE') trapped = false
      else if (where !== 'browser') visitedControls.add(where)
    }
    check('popup: keyboard focus never reaches the page behind it', trapped && visitedControls.size === 3, [...visitedControls].join(', '))

    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
    check('popup: axe finds no violations while open', axe.violations.length === 0, axe.violations.map((v) => v.id).join(', '))

    await page.keyboard.press('Escape')
    check('popup: Escape closes it', (await page.locator('dialog.donate-popup[open]').count()) === 0)

    await page.reload({ waitUntil: 'networkidle' })
    await page.waitForTimeout(6000)
    check('popup: shown at most once per session', (await page.locator('dialog.donate-popup[open]').count()) === 0)
    await page.close()
  }
  {
    const page = await newPage({ viewport: { width: 390, height: 844 } }, { popup: true })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    const dialog = page.locator('dialog.donate-popup[open]')
    await dialog.waitFor({ timeout: 7000 })
    const fits = await page.evaluate(() => {
      const r = document.querySelector('dialog.donate-popup .donate-popup__panel').getBoundingClientRect()
      const cta = document.querySelector('.donate-popup__cta').getBoundingClientRect()
      return r.left >= 0 && r.right <= innerWidth && cta.bottom <= innerHeight
    })
    check('popup: fits a 390px phone with the button visible', fits)
    await dialog.getByRole('link', { name: 'Donate Now' }).click()
    await page.waitForURL(BASE + '/donate')
    await page.locator('h1', { hasText: 'Your Support Helps' }).waitFor({ timeout: 3000 }).catch(() => {})
    const body = await page.locator('main').textContent()
    check(
      'popup: Donate Now opens /donate, which states online giving is not yet available',
      (await page.locator('dialog.donate-popup[open]').count()) === 0 && body.includes('Online donations are coming soon'),
    )
    await page.close()
  }
  {
    const page = await newPage({ viewport: { width: 1280, height: 900 } }, { popup: true })
    await page.goto(BASE + '/donate', { waitUntil: 'networkidle' })
    await page.waitForTimeout(6000)
    check('popup: never opens on the donate page', (await page.locator('dialog.donate-popup[open]').count()) === 0)
    await page.close()
  }
  {
    const page = await newPage({ viewport: { width: 1280, height: 900 } }, { popup: true })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.locator('form.contact-form').getByLabel('Name').focus()
    await page.keyboard.type('Sam')
    await page.waitForTimeout(5500)
    check('popup: does not interrupt someone typing in the form', (await page.locator('dialog.donate-popup[open]').count()) === 0)
    await page.close()
  }
  {
    const page = await newPage({ viewport: { width: 1280, height: 900 } })
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    const headerCta = page.locator('.site-header').getByRole('link', { name: 'Donate Now' })
    await headerCta.click()
    await page.waitForURL(BASE + '/donate')
    check('header: Donate Now button leads to /donate', page.url() === BASE + '/donate')
    await page.close()
  }

  // 7. Accessibility: skip link, reduced motion, footer year, axe scans
  {
    const page = await newPage()
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.keyboard.press('Tab')
    await page.waitForTimeout(350) // slide-in transition
    const skip = await page.evaluate(() => {
      const el = document.activeElement
      const r = el.getBoundingClientRect()
      return el.classList.contains('skip-link') && r.top >= 0 && r.bottom > 0
    })
    check('skip link is first tab stop and visible on focus', skip)
    const year = await page.locator('.site-footer__bottom p').textContent()
    check('footer copyright year is current', year.includes(String(new Date().getFullYear())), year)
    await page.close()

    const reduced = await newPage({ reducedMotion: 'reduce' })
    await reduced.goto(BASE + '/', { waitUntil: 'networkidle' })
    const hidden = await reduced.evaluate(() =>
      [...document.querySelectorAll('main h2, main h3, main p')].filter((el) => {
        let n = el
        while (n && n !== document.body) {
          if (getComputedStyle(n).opacity === '0') return true
          n = n.parentElement
        }
        return false
      }).length,
    )
    check('reduced motion: all content visible without scrolling', hidden === 0, `${hidden} hidden`)
    await reduced.close()

    for (const route of ['/', ...PAGES.map((p) => p.path), '/nope']) {
      for (const width of [1280, 390]) {
        const p = await newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
        await p.goto(BASE + route, { waitUntil: 'networkidle' })
        const axe = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
        check(`axe ${route} @${width}px`, axe.violations.length === 0, axe.violations.map((v) => `${v.id}: ${v.nodes.length} (${v.nodes[0]?.target})`).join('; '))
        await p.close()
      }
    }
  }
} finally {
  await browser.close()
  server.close()
}

const failed = results.filter((r) => !r.pass)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exit(failed.length ? 1 : 0)
