import { Accessibility, BookOpen, Clock, Footprints, Handshake, House, Megaphone, Network, Smile, UsersRound } from 'lucide-react'

import FaqSection from '../components/page/FaqSection.jsx'
import PageHero from '../components/page/PageHero.jsx'
import ButtonLink from '../components/ui/ButtonLink.jsx'
import CardLink from '../components/ui/CardLink.jsx'
import usePage from '../lib/usePage.js'
import './pages.css'

// Donations support the foundation's published areas of focus. This is not a
// list of funded programs or a breakdown of how funds are allocated.
const SUPPORTS = [
  { icon: BookOpen, title: 'Learning and Education' },
  { icon: Accessibility, title: 'Inclusion and Accessibility' },
  { icon: Smile, title: 'Recreation and Social Connection' },
  { icon: Footprints, title: 'Independence and Life Skills' },
  { icon: House, title: 'Family and Caregiver Support' },
  { icon: Network, title: 'Community Partnerships' },
]

const OTHER_WAYS = [
  { icon: UsersRound, title: 'Volunteer', text: 'Give your time and skills.', to: '/contact', label: 'Offer your time' },
  { icon: Handshake, title: 'Partner', text: 'Work with us as an organization or business.', to: '/contact', label: 'Start a conversation' },
  { icon: Megaphone, title: 'Spread the word', text: 'Share our mission with your community.', to: '/get-involved', label: 'More ways to help' },
]

const FAQ = [
  {
    q: 'Can I donate online today?',
    a: 'Not yet. We are setting up secure online giving and will add it to this page as soon as it is ready.',
  },
  {
    q: 'How can I give before online donations open?',
    a: 'Please contact us and tell us how you would like to support AUS Foundation. We will be glad to talk with you.',
  },
  {
    q: 'What will my donation support?',
    a: 'Donations help advance our mission across our areas of focus, including learning, inclusion and accessibility, recreation, independence, family support, and community partnerships.',
  },
  {
    q: 'Can my company or organization give or sponsor?',
    a: 'Yes. Please contact us to discuss corporate giving, sponsorship, or partnership.',
  },
]

export default function DonatePage() {
  const scope = usePage('/donate')

  return (
    <div ref={scope}>
      <PageHero
        label="Donate"
        eyebrow="Support our mission"
        title="Your Support Helps Every Child Belong."
        intro="Every contribution toward inclusion matters. Your donation helps advance learning, recreation, and family support for children and youth with disabilities across Canada."
        photo={{ name: 'together-volunteers', alt: 'Smiling young volunteers in matching shirts sort donations together.' }}
      />

      <section className="section section--sky" aria-labelledby="give-title">
        <div className="container with-aside">
          <div className="prose" data-reveal>
            <h2 id="give-title" className="section-title">
              Give With Confidence.
            </h2>
            <div className="notice" role="note">
              <Clock aria-hidden="true" size={22} />
              <div>
                <p className="notice__title">Online donations are coming soon</p>
                <p>
                  We are setting up secure online giving. If you would like to support AUS Foundation before then, please
                  contact us and we will be glad to help.
                </p>
              </div>
            </div>
            <div className="btn-row">
              <ButtonLink to="/contact" variant="accent">
                Contact Us to Give
              </ButtonLink>
              <ButtonLink to="/get-involved" variant="secondary">
                Other Ways to Help
              </ButtonLink>
            </div>
          </div>

          <aside className="aside-panel" aria-labelledby="supports-title" data-reveal="0.1">
            <h2 id="supports-title">Your support helps advance</h2>
            <ul role="list" className="support-list">
              {SUPPORTS.map(({ icon: Icon, title }) => (
                <li key={title}>
                  <span className="support-list__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  {title}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="other-ways-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="other-ways-title" className="section-title">
              Other Ways to Give.
            </h2>
            <p className="section-intro">Support does not have to be financial. Time, skills, and voices all help.</p>
          </div>
          <ul role="list" className="card-grid" data-reveal-stagger>
            {OTHER_WAYS.map(({ icon: Icon, title, text, to, label }) => (
              <li key={title} className="info-card">
                <span className="info-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </span>
                <h3 className="info-card__title">{title}</h3>
                <p className="info-card__text">{text}</p>
                <CardLink to={to} className="way-link">
                  {label}
                </CardLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection id="donate-faq-title" title="Questions About Giving." items={FAQ} tone="ivory" />
    </div>
  )
}
