// Renders public/images/aus-foundation-social-preview.jpg (1200 x 630) from
// the official logo, brand palette and hero photography.
// Run with: npm run social-image
import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { chromium } from 'playwright'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const file = (p) => pathToFileURL(path.join(root, p)).href
const out = path.join(root, 'public/images/aus-foundation-social-preview.jpg')

const html = `<!doctype html>
<html><head><style>
@font-face { font-family: Display; src: url(${file('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2')}); font-weight: 200 800; }
@font-face { font-family: Body; src: url(${file('node_modules/@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-normal.woff2')}); font-weight: 200 1000; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; background: #FFF9F0; font-family: Body; }
.wrap { display: grid; grid-template-columns: 1fr 430px; height: 100%; }
.copy { display: flex; flex-direction: column; justify-content: center; padding: 64px 40px 64px 72px; }
.logo { width: 250px; margin-bottom: 40px; }
h1 { font-family: Display; font-weight: 750; font-size: 58px; line-height: 1.02; letter-spacing: -0.035em; color: #12304A; }
h1 span { color: #0756B5; background: linear-gradient(transparent 68%, rgba(242,140,40,.38) 68%, rgba(242,140,40,.38) 92%, transparent 92%); }
p { margin-top: 24px; max-width: 30ch; font-size: 24px; line-height: 1.4; color: #344256; font-weight: 600; }
.media { position: relative; background: #EAF4FF; display: grid; place-items: center; }
.stage { position: relative; width: 300px; height: 375px; }
.block { position: absolute; inset: 0; transform: translate(20px, 28px); border-radius: 999px 999px 24px 24px; background: #079C91; }
.photo { position: absolute; inset: 0; border-radius: 999px 999px 24px 24px; overflow: hidden; }
.photo img { width: 100%; height: 100%; object-fit: cover; object-position: 58% 50%; }
.dot { position: absolute; top: 24px; left: -22px; width: 46px; height: 46px; border-radius: 50%; background: #F28C28; }
.bar { position: absolute; left: 0; right: 0; bottom: 0; height: 10px; background: linear-gradient(90deg, #0756B5 0 40%, #079C91 40% 70%, #38A852 70% 90%, #F28C28 90%); }
</style></head><body>
<div class="wrap">
  <div class="copy">
    <img class="logo" src="${file('public/images/brand/aus-foundation-logo-720.png')}" alt="">
    <h1>Inclusion, opportunity and <span>brighter futures.</span></h1>
    <p>Supporting children and youth with disabilities across Canada.</p>
  </div>
  <div class="media"><div class="stage">
    <div class="block"></div>
    <div class="photo"><img src="${file('public/images/photos/hero-canada-day-800.webp')}" alt=""></div>
    <div class="dot"></div>
  </div></div>
</div>
<div class="bar"></div>
</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
// Loaded from a file so the file:// fonts and images are allowed to load.
const tmp = path.join(root, 'node_modules/.cache/social-image.html')
await mkdir(path.dirname(tmp), { recursive: true })
await writeFile(tmp, html)
await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await mkdir(path.dirname(out), { recursive: true })
await page.screenshot({ path: out, type: 'jpeg', quality: 88 })
await browser.close()
await rm(tmp)
console.log(`wrote ${path.relative(root, out)}`)
