import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

import staticPages, { normalizeSiteUrl } from './scripts/static-pages-plugin.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL)

  return {
    plugins: [
      react(),
      staticPages({ siteUrl }),
      // Production uses font-display: optional with preloaded fonts (fast, no
      // layout shift). The dev server has no preloads, so it swaps instead to
      // always show the brand fonts while designing.
      {
        name: 'aus-dev-font-swap',
        apply: 'serve',
        transform(code, id) {
          if (id.endsWith('/src/styles/fonts.css')) return code.replaceAll('font-display: optional', 'font-display: swap')
        },
      },
    ],
    // Shared by the client and prerender builds so hydration sees the same value.
    define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  }
})
