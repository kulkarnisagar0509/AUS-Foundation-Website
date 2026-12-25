import { Suspense } from 'react'

import About from '../components/home/About.jsx'
import Belonging from '../components/home/Belonging.jsx'
import CommunityAction from '../components/home/CommunityAction.jsx'
import ContactCta from '../components/home/ContactCta.jsx'
import FocusAreas from '../components/home/FocusAreas.jsx'
import GetInvolved from '../components/home/GetInvolved.jsx'
import Hero from '../components/home/Hero.jsx'
import Services from '../components/home/Services.jsx'
import Together from '../components/home/Together.jsx'
import WhyInclusion from '../components/home/WhyInclusion.jsx'
import { HOME_META } from '../data/site.js'
import usePageMeta from '../lib/usePageMeta.js'
import useScrollReveal from '../lib/useScrollReveal.js'

const BELOW_FOLD = [Services, CommunityAction, About, FocusAreas, WhyInclusion, Belonging, GetInvolved, Together, ContactCta]

export default function HomePage() {
  usePageMeta({ ...HOME_META, canonicalPath: '/' })
  // One scope for every scroll entrance on the page, reverted on unmount.
  const revealScope = useScrollReveal()

  return (
    <div ref={revealScope}>
      <Hero />
      {/* Each boundary hydrates as its own unit of work, so the browser can
          respond to input between sections instead of one long blocking task. */}
      {BELOW_FOLD.map((Section, i) => (
        <Suspense key={i} fallback={null}>
          <Section />
        </Suspense>
      ))}
    </div>
  )
}
