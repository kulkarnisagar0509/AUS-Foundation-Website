import { useEffect } from 'react'

/**
 * Site-wide pointer micro-interactions, attached once with delegated listeners:
 *   - Ripple: pressing any .btn sends a soft ripple out from the press point.
 *   - Spotlight: on .bento-card, a gentle light follows the pointer.
 * Both are purely visual (pointer-events: none layers), skip touch-only
 * pointers for the spotlight, and do nothing under reduced motion.
 */
export default function usePointerEffects() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')

    const onPointerDown = (event) => {
      if (!motion.matches) return
      const button = event.target.closest('.btn')
      if (!button) return
      const rect = button.getBoundingClientRect()
      const ripple = document.createElement('span')
      ripple.className = 'ripple'
      ripple.setAttribute('aria-hidden', 'true')
      ripple.style.left = `${event.clientX - rect.left}px`
      ripple.style.top = `${event.clientY - rect.top}px`
      button.appendChild(ripple)
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
    }

    let frame = 0
    const onPointerMove = (event) => {
      if (!motion.matches || !finePointer.matches) return
      const card = event.target.closest('.bento-card')
      if (!card) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect()
        card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
        card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
      })
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointermove', onPointerMove)
    }
  }, [])
}
