import { useEffect, useRef, useState } from 'react'

import { gsap, MOTION_OK, useGSAP } from './gsap.js'

/**
 * Scroll-triggered entrances for everything inside the returned ref:
 *   [data-reveal]          fades and rises once when it enters the viewport
 *   [data-reveal-stagger]  its direct children enter one after another
 *   [data-reveal-media]    a photo wrapper unmasks while its image settles
 *
 * Content is visible in plain CSS; GSAP only sets the start state when the
 * visitor has not asked for reduced motion. Opacity is animated rather than
 * visibility so links and form fields stay keyboard-focusable before they are
 * revealed, and focusing anything inside a pending element finishes its entrance
 * immediately. useGSAP reverts every tween and ScrollTrigger on unmount.
 */
export default function useScrollReveal() {
  const scope = useRef(null)
  const [ready, setReady] = useState(false)

  // Set up after the page has hydrated and the browser is idle, keeping the
  // measuring work out of the initial load. Content is already visible.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 200))
    const cancel = window.cancelIdleCallback ?? clearTimeout
    const id = idle(() => setReady(true), { timeout: 1500 })
    return () => cancel(id)
  }, [])

  useGSAP(
    () => {
      if (!ready) return
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(scope)
        const once = (trigger, start = 'top 88%') => ({ trigger, start, once: true })
        const entrances = []
        // Pages are prerendered, so anything already on screen (or scrolled past)
        // when JavaScript arrives has been seen. Leave it alone rather than
        // hiding it and playing the entrance again.
        const pending = (el) => el.getBoundingClientRect().top > window.innerHeight

        q('[data-reveal]').filter(pending).forEach((el) => {
          entrances.push({
            els: [el],
            anim: gsap.from(el, {
              opacity: 0,
              y: 28,
              duration: 0.9,
              ease: 'power3.out',
              delay: Number(el.dataset.reveal) || 0,
              scrollTrigger: once(el),
            }),
          })
        })

        q('[data-reveal-stagger]').forEach((group) => {
          const items = [...group.children].filter(pending)
          if (!items.length) return
          entrances.push({
            els: items,
            anim: gsap.from(items, {
              opacity: 0,
              y: 36,
              duration: 0.85,
              ease: 'power3.out',
              stagger: 0.09,
              scrollTrigger: once(group, 'top 85%'),
            }),
          })
        })

        q('[data-reveal-media]').filter(pending).forEach((el) => {
          const img = el.querySelector('img')
          const tl = gsap.timeline({ scrollTrigger: once(el, 'top 90%') })
          tl.from(el, { clipPath: 'inset(8% 8% 8% 8%)', duration: 1.1, ease: 'power3.out' })
          if (img) tl.from(img, { scale: 1.12, duration: 1.4, ease: 'power3.out' }, 0)
          entrances.push({ els: [el], anim: tl })
        })

        // Parallax: the photo drifts slightly within its frame while the frame
        // scrolls past. The image is pre-scaled in CSS so edges never show.
        q('[data-parallax]').forEach((frame) => {
          const img = frame.querySelector('img')
          const depth = Number(frame.dataset.parallax) || 5
          if (!img) return
          gsap.fromTo(
            img,
            { yPercent: -depth },
            {
              yPercent: depth,
              ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })

        // Keyboard users: never leave focused content transparent. Mouse focus is
        // ignored, because jumping the element mid-click would swallow the click.
        const onFocusIn = (event) => {
          if (!event.target.matches?.(':focus-visible')) return
          entrances.forEach(({ els, anim }) => {
            if (anim.progress() < 1 && els.some((el) => el.contains(event.target))) anim.progress(1)
          })
        }
        const root = scope.current
        root.addEventListener('focusin', onFocusIn)
        return () => root.removeEventListener('focusin', onFocusIn)
      })
    },
    { scope, dependencies: [ready] },
  )

  return scope
}
