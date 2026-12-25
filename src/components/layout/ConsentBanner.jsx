import { useEffect, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router'

import {
  analyticsConfigured,
  CONSENT_CHANGE_EVENT,
  getConsent,
  loadAnalytics,
  OPEN_CONSENT_EVENT,
  setConsent,
} from '../../lib/analytics.js'
import './consent-banner.css'

function subscribe(onChange) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/**
 * Only rendered when analytics is configured. The site sets no cookies of its
 * own, so without analytics there is nothing to consent to and no banner.
 * Consent lives in localStorage, which does not exist when pages are
 * prerendered, so the server snapshot is "unknown" and the banner appears
 * after hydration if no choice has been made.
 */
export default function ConsentBanner() {
  const consent = useSyncExternalStore(subscribe, getConsent, () => 'unknown')
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    if (!analyticsConfigured) return
    const reopen = () => setReopened(true)
    window.addEventListener(OPEN_CONSENT_EVENT, reopen)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
  }, [])

  useEffect(() => {
    if (consent === 'granted') loadAnalytics()
  }, [consent])

  const open = analyticsConfigured && (consent === null || reopened)
  if (!open) return null

  const choose = (value) => {
    setConsent(value)
    setReopened(false)
  }

  return (
    <section className="consent" role="region" aria-labelledby="consent-title">
      <div className="consent__inner">
        <div>
          <h2 id="consent-title" className="consent__title">
            Help us improve this website
          </h2>
          <p className="consent__text">
            With your permission, we use Google Analytics cookies to understand how visitors use our site. We do not
            use advertising cookies. You can change your choice at any time from the footer. Read our{' '}
            <Link to="/privacy-policy">Privacy Policy</Link>.
          </p>
        </div>
        <div className="consent__actions">
          <button type="button" className="consent__btn consent__btn--secondary" onClick={() => choose('denied')}>
            Decline
          </button>
          <button type="button" className="consent__btn" onClick={() => choose('granted')}>
            Accept analytics
          </button>
        </div>
      </div>
    </section>
  )
}
