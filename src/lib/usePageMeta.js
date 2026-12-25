import { useEffect } from 'react'

import { SITE_URL } from './env.js'

function setMeta(selector, attr, key, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  let og = document.head.querySelector('meta[property="og:url"]')
  if (!href) {
    el?.remove()
    og?.remove()
    return
  }
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
  setMeta('meta[property="og:url"]', 'property', 'og:url', href)
}

/**
 * Keeps document metadata in step with client-side navigation. The initial
 * HTML for each route is generated at build time (scripts/static-pages-plugin.js)
 * so crawlers that do not run JavaScript still receive the right tags.
 */
export default function usePageMeta({ title, description, robots, canonicalPath = null }) {
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[name="robots"]', 'name', 'robots', robots)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setCanonical(SITE_URL && canonicalPath ? `${SITE_URL}${canonicalPath}` : null)
  }, [title, description, robots, canonicalPath])
}
