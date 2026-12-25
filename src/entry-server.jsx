// Build-time renderer used by scripts/prerender.mjs. It renders a route to
// static HTML so text and images paint before any JavaScript has loaded; the
// browser then hydrates that markup (see main.jsx).
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'

import AppRoutes from './AppRoutes.jsx'

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}
