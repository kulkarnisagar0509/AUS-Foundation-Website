import { GA_MEASUREMENT_ID } from './env.js'

/**
 * Consent-gated Google Analytics 4. Nothing loads, and no cookies are set,
 * unless VITE_GA_MEASUREMENT_ID is configured AND the visitor accepts.
 */
const STORAGE_KEY = 'aus-analytics-consent'
export const OPEN_CONSENT_EVENT = 'aus:open-consent'
export const CONSENT_CHANGE_EVENT = 'aus:consent-change'
export const analyticsConfigured = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)

let loaded = false
// Fallback when storage is blocked (e.g. some private modes): remember for this visit.
let memoryConsent = null

export function getConsent() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? memoryConsent
  } catch {
    return null
  }
}

export function setConsent(value) {
  memoryConsent = value
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Storage can be unavailable (private mode). Consent then lasts for this visit only.
  }
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
  if (value === 'granted') loadAnalytics()
  else if (loaded) {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
  }
}

export function loadAnalytics() {
  if (!analyticsConfigured || loaded) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied' })
  window.gtag('js', new Date())
  // Page views are sent manually on route change.
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false, anonymize_ip: true })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)
}

export function trackPageView(path) {
  if (!loaded) return
  window.gtag('event', 'page_view', { page_path: path, page_title: document.title })
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))
}
