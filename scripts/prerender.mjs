// Prerenders every route into the files written by `vite build`, so the page
// content is in the initial HTML: it paints before JavaScript downloads and is
// visible to crawlers and visitors without JavaScript. The browser then
// hydrates the same markup (src/main.jsx).
//
// Runs automatically as part of `npm run build`.
import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { build } from 'vite'

import { PAGES } from '../src/data/site.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrOut = path.join(root, 'node_modules/.cache/prerender')
const ROOT_TAG = '<div id="root"></div>'

// Each output file and the URL whose content it should contain.
const TARGETS = [
  { file: 'index.html', url: '/' },
  ...PAGES.map((p) => ({ file: `${p.path.slice(1)}/index.html`, url: p.path })),
  // Any unmatched URL renders the Not Found screen.
  { file: '404.html', url: '/__not-found__' },
]

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: ssrOut,
    emptyOutDir: true,
    copyPublicDir: false,
  },
})

const { render } = await import(pathToFileURL(path.join(ssrOut, 'entry-server.js')).href)

for (const page of TARGETS) {
  const file = path.join(dist, page.file)
  const html = await readFile(file, 'utf8')
  if (!html.includes(ROOT_TAG)) throw new Error(`${page.file}: missing ${ROOT_TAG}`)
  const markup = render(page.url)
  if (!markup.includes('<h1')) throw new Error(`${page.file}: rendered markup has no <h1>`)
  await writeFile(file, html.replace(ROOT_TAG, `<div id="root">${markup}</div>`))
  console.log(`prerendered ${page.url.padEnd(18)} -> dist/${page.file} (${(markup.length / 1024).toFixed(1)} KB)`)
}

await rm(ssrOut, { recursive: true, force: true })
