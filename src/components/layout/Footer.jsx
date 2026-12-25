import { useSyncExternalStore } from 'react'
import { Link } from 'react-router'

import { DONATE_HREF, SUPPORT_HREF } from '../../data/site.js'
import { analyticsConfigured, openConsentSettings } from '../../lib/analytics.js'
import { BrandLogo } from '../ui/BrandLogo.jsx'
import './footer.css'

const EXPLORE = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/programs', label: 'Our Programs' },
  { to: '/impact', label: 'Our Impact' },
]

const INVOLVED = [
  { to: DONATE_HREF, label: 'Donate Now' },
  { to: SUPPORT_HREF, label: 'Support Our Mission' },
  { to: '/get-involved', label: 'Ways to Get Involved' },
  { to: '/contact', label: 'Contact Us' },
]

const LEGAL = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Use' },
  { to: '/accessibility', label: 'Accessibility Statement' },
]

function LinkColumn({ title, links }) {
  const id = `footer-${title.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <nav className="footer-col" aria-labelledby={id}>
      <h2 id={id} className="footer-col__title">
        {title}
      </h2>
      <ul role="list">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="footer-link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

const subscribeNever = () => () => {}

/**
 * Prerendered HTML carries the build year (__BUILD_YEAR__, set in vite.config.js);
 * after hydration the visitor's current year takes over, with no hydration
 * mismatch and no manual edits each January.
 */
function useCurrentYear() {
  return useSyncExternalStore(subscribeNever, () => new Date().getFullYear(), () => __BUILD_YEAR__)
}

export default function Footer() {
  const year = useCurrentYear()

  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            {/* The logo's navy lettering needs a light surface to stay legible. */}
            <div className="site-footer__logo-plate">
              <BrandLogo alt="AUS Foundation" sizes="200px" />
            </div>
            <p className="site-footer__mission">
              Supporting children and youth with disabilities across Canada through inclusion, independence, learning
              and community.
            </p>
          </div>

          <LinkColumn title="Explore" links={EXPLORE} />
          <LinkColumn title="Get Involved" links={INVOLVED} />
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {year} AUS Foundation. All rights reserved.</p>
          <ul role="list" className="site-footer__legal" aria-label="Legal">
            {LEGAL.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="footer-link">
                  {link.label}
                </Link>
              </li>
            ))}
            {analyticsConfigured && (
              <li>
                <button type="button" className="footer-link footer-link--button" onClick={openConsentSettings}>
                  Cookie Settings
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  )
}
