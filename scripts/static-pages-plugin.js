import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { HOME_META, NOT_FOUND_META, PAGES, SOCIAL_IMAGE } from '../src/data/site.js'

/**
 * Social crawlers and search engines read the initial HTML, not the DOM after
 * React renders. This plugin writes a static HTML entry for every known route
 * with its own title, description and robots tags, plus a 404.html that static
 * hosts (Vercel, Netlify, Cloudflare Pages, GitHub Pages) serve with a real
 * HTTP 404 status for unknown URLs.
 */

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function normalizeSiteUrl(raw) {
  if (!raw) return ''
  const value = raw.trim().replace(/\/+$/, '')
  if (!/^https:\/\/[^/\s]+\.[^/\s]+/.test(value)) {
    throw new Error(`VITE_SITE_URL must be an absolute https:// URL, received "${raw}"`)
  }
  return value
}

function siteUrlTags(siteUrl, pathname) {
  if (!siteUrl) return ''
  const pageUrl = `${siteUrl}${pathname}`
  const image = `${siteUrl}${SOCIAL_IMAGE.path}`
  return [
    `<link rel="canonical" href="${pageUrl}" />`,
    `<meta property="og:url" content="${pageUrl}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:secure_url" content="${image}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="${SOCIAL_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${SOCIAL_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(SOCIAL_IMAGE.alt)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(SOCIAL_IMAGE.alt)}" />`,
  ].join('\n    ')
}

function setMeta(html, attr, key, value) {
  const pattern = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`)
  if (!pattern.test(html)) throw new Error(`index.html is missing <meta ${attr}="${key}">`)
  return html.replace(pattern, `$1${escapeAttr(value)}$2`)
}

function applyMeta(html, meta) {
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(meta.title)}</title>`)
  out = setMeta(out, 'name', 'description', meta.description)
  out = setMeta(out, 'name', 'robots', meta.robots)
  out = setMeta(out, 'property', 'og:title', meta.title)
  out = setMeta(out, 'property', 'og:description', meta.description)
  out = setMeta(out, 'name', 'twitter:title', meta.title)
  out = setMeta(out, 'name', 'twitter:description', meta.description)
  return out
}

const stripHomeOnly = (html) => html.replace(/\s*<link[^>]*data-home-only[^>]*\/>/s, '')

export default function staticPages({ siteUrl }) {
  let outDir = 'dist'

  return {
    name: 'aus-static-pages',
    // Client build only; the prerender step's SSR build must not run it.
    apply: (_config, env) => env.command === 'build' && !env.isSsrBuild,

    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },

    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        let out = html.replace(/<!-- %SITE_URL_TAGS%[^>]*-->/, siteUrlTags(siteUrl, '/'))
        // Preload the Latin subsets of both web fonts so text renders in its
        // final font sooner and the font swap does not shift the layout.
        if (ctx.bundle) {
          const fonts = Object.keys(ctx.bundle).filter((f) =>
            /(bricolage-grotesque|nunito-sans)-latin-wght-normal-[\w-]+\.woff2$/.test(f),
          )
          const tags = fonts
            .map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`)
            .join('\n    ')
          out = out.replace('</title>', `</title>\n    ${tags}`)
        }
        return out
      },
    },

    async writeBundle() {
      const indexPath = path.join(outDir, 'index.html')
      const home = applyMeta(await readFile(indexPath, 'utf8'), HOME_META)
      await writeFile(indexPath, home)

      const withoutUrlTags = (html) =>
        html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '')
      // Each page's canonical URL and og:url point at that page, not the homepage.
      const withPageUrl = (html, pathname) =>
        siteUrl
          ? html
              .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${siteUrl}${pathname}$2`)
              .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${siteUrl}${pathname}$2`)
          : html

      for (const page of PAGES) {
        const html = stripHomeOnly(withPageUrl(applyMeta(home, page.meta), page.path))
        const dir = path.join(outDir, page.path.slice(1))
        await mkdir(dir, { recursive: true })
        await writeFile(path.join(dir, 'index.html'), html)
      }

      await writeFile(
        path.join(outDir, '404.html'),
        stripHomeOnly(withoutUrlTags(applyMeta(home, NOT_FOUND_META))),
      )

      const robots = ['User-agent: *', 'Allow: /']
      if (siteUrl) {
        robots.push(`Sitemap: ${siteUrl}/sitemap.xml`)
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          `  <url><loc>${siteUrl}/</loc></url>`,
          ...PAGES.map((p) => `  <url><loc>${siteUrl}${p.path}</loc></url>`),
          '</urlset>',
          '',
        ].join('\n')
        await writeFile(path.join(outDir, 'sitemap.xml'), sitemap)
      } else {
        this.warn(
          'VITE_SITE_URL is not set: canonical URL, og:url, og:image and sitemap.xml were skipped. ' +
            'Set it to the verified production domain before deploying.',
        )
      }
      await writeFile(path.join(outDir, 'robots.txt'), robots.join('\n') + '\n')
    },
  }
}
