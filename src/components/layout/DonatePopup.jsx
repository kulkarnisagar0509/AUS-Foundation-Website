import { HeartHandshake, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'

import { DONATE_HREF } from '../../data/site.js'
import { BrandMark } from '../ui/BrandLogo.jsx'
import './donate-popup.css'

const DELAY_MS = 5000
const SEEN_KEY = 'aus-donate-popup-seen'

function alreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // Storage unavailable: the popup may show again on the next page load.
  }
}

/**
 * Invites visitors to donate, five seconds after they arrive.
 * Shown at most once per browsing session, never on the donate page itself,
 * and never while someone is typing in a form or using the mobile menu.
 * Built on the native <dialog> element: showModal() makes the rest of the page
 * inert and keeps keyboard focus inside, Escape closes it, and focus returns
 * to where the visitor was afterwards.
 */
export default function DonatePopup() {
  const dialogRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (alreadySeen()) return
    const timer = setTimeout(() => {
      const dialog = dialogRef.current
      const active = document.activeElement
      const typing = active?.matches?.('input, textarea, select, [contenteditable="true"]')
      const busy =
        window.location.pathname === DONATE_HREF ||
        typing ||
        document.documentElement.classList.contains('menu-open') ||
        document.querySelector('dialog[open]')
      if (!dialog || busy) return
      markSeen()
      dialog.showModal()
      // Start on the heading so screen readers announce the message first;
      // Tab then reaches the buttons.
      dialog.querySelector('.donate-popup__title')?.focus()
    }, DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  const close = () => dialogRef.current?.close()

  const donate = (event) => {
    event.preventDefault()
    close()
    navigate(DONATE_HREF)
  }

  return (
    <dialog
      ref={dialogRef}
      className="donate-popup"
      aria-labelledby="donate-popup-title"
      aria-describedby="donate-popup-text"
      // Clicking the dimmed backdrop (the dialog element itself) closes it.
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className="donate-popup__panel">
        <button type="button" className="donate-popup__close" onClick={close}>
          <X aria-hidden="true" size={20} />
          <span className="visually-hidden">Close donation message</span>
        </button>

        <div className="donate-popup__art" aria-hidden="true">
          <BrandMark className="donate-popup__mark" />
          <span className="donate-popup__icon">
            <HeartHandshake size={22} strokeWidth={2} />
          </span>
        </div>

        <p className="donate-popup__eyebrow">Every child deserves to belong</p>
        <h2 id="donate-popup-title" className="donate-popup__title" tabIndex={-1}>
          Help a Child Find Their Place.
        </h2>
        <p id="donate-popup-text" className="donate-popup__text">
          Your donation helps advance learning, recreation, and family support for children and youth with disabilities
          across Canada.
        </p>

        <div className="donate-popup__actions">
          <a href={DONATE_HREF} className="btn btn--accent donate-popup__cta" onClick={donate}>
            <span>Donate Now</span>
          </a>
          <button type="button" className="donate-popup__later" onClick={close}>
            Maybe later
          </button>
        </div>
      </div>
    </dialog>
  )
}
