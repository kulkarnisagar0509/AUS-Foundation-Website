import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router'

import { DONATE_HREF, PRIMARY_NAV } from '../../data/site.js'
import ButtonLink from '../ui/ButtonLink.jsx'
import { BrandLogo } from '../ui/BrandLogo.jsx'
import './header.css'

const DESKTOP_QUERY = '(min-width: 1120px)'

export default function Header({ menuOpen, setMenuOpen, scrolled }) {
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  const wasOpen = useRef(false)

  // Escape closes; Tab stays inside the header while the menu is open
  // (main content and footer are made inert by SiteLayout).
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.documentElement.classList.add('menu-open')
    panelRef.current?.querySelector('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.documentElement.classList.remove('menu-open')
    }
  }, [menuOpen, setMenuOpen])

  // When the menu closes, return focus to the toggle instead of losing it to
  // <body>. SiteLayout runs afterwards and moves focus to new content when the
  // close was caused by navigation.
  useEffect(() => {
    if (wasOpen.current && !menuOpen) {
      const active = document.activeElement
      if (!active || active === document.body || panelRef.current?.contains(active)) {
        toggleRef.current?.focus()
      }
    }
    wasOpen.current = menuOpen
  }, [menuOpen])

  // Close the mobile menu if the viewport grows to the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = (e) => e.matches && setMenuOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [setMenuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
      <div className="container site-header__bar">
        <Link to="/" className="site-header__logo" aria-label="AUS Foundation home" onClick={closeMenu}>
          <BrandLogo alt="" sizes="(max-width: 640px) 120px, 140px" priority />
        </Link>

        <nav className="site-nav" aria-label="Main">
          <ul role="list" className="site-nav__list">
            {PRIMARY_NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className="site-nav__link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink to={DONATE_HREF} variant="accent" className="site-header__cta" arrow={false}>
          Donate Now
        </ButtonLink>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {/* Three bars that morph into a close icon */}
          <span className="menu-toggle__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className="mobile-menu"
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile" className="container">
          <ul role="list" className="mobile-menu__list">
            {PRIMARY_NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className="mobile-menu__link" onClick={closeMenu}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ButtonLink to={DONATE_HREF} variant="accent" className="mobile-menu__cta" onClick={closeMenu}>
            Donate Now
          </ButtonLink>
        </nav>
      </div>
    </header>
  )
}
