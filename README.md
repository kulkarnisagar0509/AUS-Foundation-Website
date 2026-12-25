# AUS Foundation website

Homepage for AUS Foundation, a Canadian nonprofit supporting children and youth with disabilities.
React 19 + Vite 8, plain CSS with design tokens, React Router, GSAP (ScrollTrigger, SplitText) via @gsap/react, Lucide icons.

## Commands

```bash
npm install          # install dependencies
npm run dev          # development server at http://localhost:5173
npm run build        # production build into dist/, then prerender every route (scripts/prerender.mjs)
npm run preview      # serve the production build at http://localhost:4173
npm run lint         # oxlint
npm test             # end-to-end QA against dist/ (run `npm run build` first)
npm run images       # regenerate optimized photos, logo sizes and favicons (Python + Pillow)
npm run social-image # regenerate public/images/aus-foundation-social-preview.jpg (Playwright)
```

## Configuration

Copy `.env.example` to `.env.local`. All values are public build-time settings; never put secrets in `VITE_` variables.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Verified production domain (`https://…`). Adds canonical URL, `og:url`, absolute `og:image` / `twitter:image`, and `sitemap.xml`. **Required before launch** for social link previews. |
| `VITE_CONTACT_ENDPOINT` | JSON POST endpoint for the homepage contact form (e.g. Formspree or a serverless function). Until set, the form validates input and tells visitors their message was **not** sent. |
| `VITE_GA_MEASUREMENT_ID` | Optional GA4 ID. When set, a consent banner appears and analytics loads only after the visitor accepts. |

## Routes

| Path | Page |
| --- | --- |
| `/` | Homepage |
| `/about` | About Us: mission, beliefs, approach, who we serve |
| `/programs` | Areas of focus (clearly labelled as areas, not running programs) and FAQ |
| `/impact` | What inclusion makes possible and how impact is approached (no invented data) |
| `/get-involved` | Ways to help, getting started, FAQ |
| `/contact` | Contact form and guidance |
| `/donate` | Donation information; states online giving is not yet available |
| `/privacy-policy`, `/terms`, `/accessibility` | Policy pages describing the site's actual behaviour (need legal review before launch) |
| anything else | Branded 404 screen (`noindex`), served with HTTP 404 by static hosts |

Each page's title and description live in `src/data/site.js` (`PAGES`) and are written into
its static HTML at build time, so crawlers and social previews get correct metadata without
running JavaScript. No SPA rewrite rule is needed on Vercel, Netlify, Cloudflare Pages or GitHub Pages.
Do **not** add a catch-all rewrite to `index.html`, or unknown URLs will return HTTP 200.

## Project structure

```
assets-src/          source masters (official logo/icon, original photos), never served directly
public/              favicons, manifest, security headers, optimized images
scripts/             image pipeline, social image renderer, build plugin, QA suite
src/data/site.js     routes, navigation and page metadata (shared with the build plugin)
src/components/      layout (header, footer, consent), ui primitives, homepage sections
src/pages/           Home, Under Construction, Not Found
```

## Prerendering

`npm run build` renders every route to static HTML after the client build, so page content
paints before JavaScript loads and is visible to crawlers. The browser then hydrates that
markup (`src/main.jsx`). Components must render the same output on the server and in the
browser: read browser-only values (localStorage, the current date) in effects or through
`useSyncExternalStore` with a server snapshot, as the footer year and consent banner do.

## Donations

- `/donate` is the single donation destination. Every "Donate Now" button (header, mobile menu,
  Get Involved card, closing section, footer, popup) links there.
- No payment provider is connected, so `/donate` states that online donations are coming soon.
  When a provider is chosen, build the real page at that route.
- The donation popup (`src/components/layout/DonatePopup.jsx`) opens 5 seconds after arrival,
  at most once per browser session, never on `/donate`, and never while a visitor is typing.

## Motion and effects

GSAP (ScrollTrigger) plus CSS only. Hero entrance, aurora light, wave, floating clay sphere and
the closing-section blob are CSS keyframes so they run from the prerendered HTML. GSAP handles
scroll reveals, parallax and the desktop cursor glow. Pointer effects (ripple, card spotlight)
are delegated listeners in `src/lib/usePointerEffects.js`. Everything respects
`prefers-reduced-motion`, and pointer-only effects are disabled on touch screens.

Photo credits and licences: see `CREDITS.md`.
