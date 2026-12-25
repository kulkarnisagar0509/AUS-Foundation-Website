import { useCallback, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'

import { trackPageView } from '../../lib/analytics.js'
import usePointerEffects from '../../lib/usePointerEffects.js'
import { ToastProvider } from '../ui/Toast.jsx'
import ConsentBanner from './ConsentBanner.jsx'
import DonatePopup from './DonatePopup.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

export default function SiteLayout() {
  const location = useLocation()
  // The menu is open for the location it was opened on, so any navigation
  // (link, back button, hash change) closes it without an extra effect.
  const [menuOpenAt, setMenuOpenAt] = useState(null)
  const menuOpen = menuOpenAt === location.key
  const setMenuOpen = useCallback((open) => setMenuOpenAt(open ? location.key : null), [location.key])
  const [scrolled, setScrolled] = useState(false)
  const sentinelRef = useRef(null)
  const mainRef = useRef(null)
  const firstRender = useRef(true)
  usePointerEffects()

  // Header shadow once the page has scrolled past the top sentinel.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [])

  // Route and hash changes: move scroll and focus to the new content so
  // keyboard and screen-reader users land in the right place.
  useEffect(() => {
    const isFirst = firstRender.current
    firstRender.current = false

    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (target) {
        // Wait a frame so a freshly mounted page has laid out.
        requestAnimationFrame(() => {
          target.scrollIntoView({ block: 'start' })
          if (!isFirst) target.focus({ preventScroll: true })
        })
        return
      }
    }

    if (!isFirst) {
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [location.pathname, location.hash, location.key])

  useEffect(() => {
    trackPageView(location.pathname)
  }, [location.pathname])

  return (
    <ToastProvider>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div ref={sentinelRef} className="scroll-sentinel" aria-hidden="true" />
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} />
      <main id="main" ref={mainRef} tabIndex={-1} inert={menuOpen}>
        {/* Page transition: content rises in after in-app navigation. The
            initial (prerendered) load never animates. */}
        <div key={location.pathname} className={location.key === 'default' ? 'page' : 'page page--enter'}>
          <Outlet />
        </div>
      </main>
      <div inert={menuOpen}>
        <Footer />
      </div>
      <ConsentBanner />
      <DonatePopup />
    </ToastProvider>
  )
}
