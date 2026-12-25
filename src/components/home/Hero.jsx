import { useRef } from 'react'

import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap.js'
import ButtonLink from '../ui/ButtonLink.jsx'
import Photo from '../ui/Photo.jsx'
import './hero.css'

// Four arcs around the photo chip, in the order and colours of the logo swoosh.
const RING = { r: 56, gap: 9 }
const CIRC = 2 * Math.PI * RING.r
const SEGMENT = CIRC / 4 - RING.gap
const ARC_COLOURS = ['var(--hero-arc-blue)', 'var(--teal-bright)', 'var(--green)', 'var(--orange)']

// One period of the wave, repeated twice so a -50% slide loops seamlessly.
const WAVE = 'M0,32 C360,0 1080,64 1440,32 C1800,0 2520,64 2880,32 L2880,64 L0,64 Z'

/**
 * The hero is prerendered, so its entrance runs as CSS keyframes (hero.css):
 * the animation starts the moment the HTML paints, without waiting for
 * JavaScript, and hydration does not replay it. GSAP adds the interactive
 * layer once hydrated: scroll parallax wherever motion is allowed, and a
 * pointer-following glow on desktop with a mouse.
 */
export default function Hero() {
  const scope = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        { motion: MOTION_OK, fine: '(hover: hover) and (pointer: fine)', wide: '(min-width: 960px)' },
        ({ conditions }) => {
          if (!conditions.motion) return
          const hero = scope.current

          // Parallax: one scrubbed 0 to 1 value; hero.css turns it into
          // different translate depths per layer.
          gsap.to(hero, {
            '--hero-scroll': 1,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
          })

          if (!(conditions.fine && conditions.wide)) return
          const glow = hero.querySelector('.hero__glow')
          const xTo = gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3' })
          const yTo = gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3' })
          const move = (e) => {
            const r = hero.getBoundingClientRect()
            xTo(e.clientX - r.left)
            yTo(e.clientY - r.top)
          }
          const show = () => gsap.to(glow, { opacity: 1, duration: 0.6 })
          const hide = () => gsap.to(glow, { opacity: 0, duration: 0.6 })
          hero.addEventListener('pointermove', move)
          hero.addEventListener('pointerenter', show)
          hero.addEventListener('pointerleave', hide)
          return () => {
            hero.removeEventListener('pointermove', move)
            hero.removeEventListener('pointerenter', show)
            hero.removeEventListener('pointerleave', hide)
          }
        },
      )
    },
    { scope },
  )

  return (
    <section ref={scope} className="hero on-dark" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="aurora aurora--blue" />
        <span className="aurora aurora--teal" />
        <span className="aurora aurora--green" />
      </div>
      <span className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--on-dark">Every child deserves to belong</p>
          <h1 id="hero-title" className="hero__title">
            A More Inclusive World Starts With <span className="hero__highlight">Every Child.</span>
          </h1>
          <p className="hero__text">
            Every child deserves the opportunity to learn, connect, explore their interests, and build a future on their
            own terms. AUS Foundation works to create more inclusive communities where children and youth with
            disabilities can participate, grow, and thrive.
          </p>
          <div className="btn-row hero__actions">
            <ButtonLink to="/#support" variant="accent">
              Support Our Mission
            </ButtonLink>
            <ButtonLink to="/#about" variant="outline-light" arrow={false}>
              Discover Our Mission
            </ButtonLink>
          </div>
        </div>

        <div className="hero__visual">
          <span className="hero__block" aria-hidden="true" />
          <div className="hero__photo">
            <Photo
              name="hero-volunteers"
              priority
              sizes="(min-width: 1280px) 560px, (min-width: 960px) 44vw, 88vw"
              alt="Three smiling volunteers in matching volunteer t-shirts work together at a donation table."
            />
          </div>
          <div className="hero__chip">
            <svg className="hero__ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
              {ARC_COLOURS.map((colour, i) => (
                <circle
                  key={colour}
                  className="hero__arc"
                  cx="60"
                  cy="60"
                  r={RING.r}
                  fill="none"
                  stroke={colour}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={`${SEGMENT} ${CIRC - SEGMENT}`}
                  strokeDashoffset={-(i * (CIRC / 4)) - RING.gap / 2}
                  transform="rotate(-90 60 60)"
                  style={{ '--i': i }}
                />
              ))}
            </svg>
            <div className="hero__chip-photo">
              <Photo
                name="hero-hands"
                sizes="(min-width: 960px) 220px, 34vw"
                alt="Many hands in colourful sweaters stacked together in a circle."
              />
            </div>
          </div>
          <span className="hero__dot" aria-hidden="true" />
          <span className="hero__float-ring" aria-hidden="true" />
        </div>
      </div>

      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 2880 64" preserveAspectRatio="none" focusable="false">
          <path className="hero__wave-back" d={WAVE} />
          <path className="hero__wave-front" d={WAVE} />
        </svg>
      </div>
    </section>
  )
}
