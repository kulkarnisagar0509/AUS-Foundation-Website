import { PAGES } from '../data/site.js'
import usePageMeta from './usePageMeta.js'
import useScrollReveal from './useScrollReveal.js'

/**
 * Inner-page setup: applies the page's title/description from site.js (the
 * same values the build writes into its static HTML) and returns the scope
 * ref for scroll-reveal animations.
 */
export default function usePage(path) {
  const page = PAGES.find((p) => p.path === path)
  usePageMeta({ ...page.meta, canonicalPath: path })
  return useScrollReveal()
}
