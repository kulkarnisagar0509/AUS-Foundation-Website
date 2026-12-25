// Public, build-time configuration only. Never place secrets in VITE_ variables:
// everything here is bundled into client JavaScript. See .env.example.
const clean = (value) => (value || '').trim()

export const SITE_URL = clean(import.meta.env.VITE_SITE_URL).replace(/\/+$/, '')
export const CONTACT_ENDPOINT = clean(import.meta.env.VITE_CONTACT_ENDPOINT)
export const GA_MEASUREMENT_ID = clean(import.meta.env.VITE_GA_MEASUREMENT_ID)
