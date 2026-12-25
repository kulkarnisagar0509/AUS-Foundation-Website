import { Check } from 'lucide-react'
import { Link } from 'react-router'

import ContactForm from '../components/home/ContactForm.jsx'
import FaqSection from '../components/page/FaqSection.jsx'
import PageHero from '../components/page/PageHero.jsx'
import CardLink from '../components/ui/CardLink.jsx'
import usePage from '../lib/usePage.js'
import './pages.css'

const WHO = ['Families and caregivers', 'Educators and schools', 'Volunteers', 'Community organizations', 'Businesses and potential partners']

const INCLUDE = [
  'Who you are, and your organization if you have one',
  'What you would like to talk about',
  'How we can best get back to you',
]

const FAQ = [
  {
    q: 'What can I contact AUS Foundation about?',
    a: 'Anything related to our mission: volunteering, partnerships, family support, donations, media, or general questions about inclusion for children and youth with disabilities.',
  },
  {
    q: 'Can I request information in an accessible format?',
    a: 'Yes. Let us know in your message which format works best for you and we will do our best to provide it.',
  },
  {
    q: 'How is my information used?',
    a: (
      <p>
        We use the details you send only to respond to your message. Our <Link to="/privacy-policy">Privacy Policy</Link>{' '}
        explains how this website handles information.
      </p>
    ),
  },
]

export default function ContactPage() {
  const scope = usePage('/contact')

  return (
    <div ref={scope}>
      <PageHero
        label="Contact Us"
        eyebrow="Get in touch"
        title="Let’s Create a More Inclusive Future."
        intro="Have a question, an idea, or an interest in working together? We would love to hear from you."
        photo={{ name: 'action-circle', alt: 'A group of people sits in a wide circle of chairs on a lawn, talking together.' }}
      />

      <section className="section section--sky" aria-labelledby="contact-form-title">
        <div className="container with-aside">
          <div data-reveal>
            <h2 id="contact-form-title" className="section-title contact-page__title">
              Send Us a Message.
            </h2>
            <ContactForm />
          </div>

          <aside className="aside-panel" aria-label="Contact guidance" data-reveal="0.1">
            <div>
              <h2>Who can reach out</h2>
              <ul role="list" className="aside-list">
                {WHO.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Helpful to include</h2>
              <ul role="list" className="aside-list">
                {INCLUDE.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="aside-panel__links">
              <h2>Looking for something else?</h2>
              <CardLink to="/get-involved">Ways to get involved</CardLink>
              <CardLink to="/donate">Donate to AUS Foundation</CardLink>
              <CardLink to="/programs">Our areas of focus</CardLink>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection id="contact-faq-title" title="Before You Write." items={FAQ} />
    </div>
  )
}
