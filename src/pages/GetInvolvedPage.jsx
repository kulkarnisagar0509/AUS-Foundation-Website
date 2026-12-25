import { Briefcase, Gift, Handshake, Heart, ListChecks, MessageCircle, PartyPopper, Rocket, UsersRound } from 'lucide-react'

import ShareButton from '../components/home/ShareButton.jsx'
import CtaBand from '../components/page/CtaBand.jsx'
import FaqSection from '../components/page/FaqSection.jsx'
import PageHero from '../components/page/PageHero.jsx'
import ButtonLink from '../components/ui/ButtonLink.jsx'
import CardLink from '../components/ui/CardLink.jsx'
import usePage from '../lib/usePage.js'
import './pages.css'

const WAYS = [
  {
    icon: UsersRound,
    title: 'Volunteer',
    text: 'Share your time, skills, and ideas. Tell us what you enjoy and when you are available.',
    link: { to: '/contact', label: 'Offer your time' },
  },
  {
    icon: Handshake,
    title: 'Partner With Us',
    text: 'Schools, organizations, and businesses can work with us to build more accessible, inclusive communities.',
    link: { to: '/contact', label: 'Start a conversation' },
  },
  {
    icon: Briefcase,
    title: 'Share Your Expertise',
    text: 'Educators, therapists, designers, and other professionals can help with knowledge and advice.',
    link: { to: '/contact', label: 'Tell us how you can help' },
  },
  {
    icon: PartyPopper,
    title: 'Fundraise in Your Community',
    text: 'Plan an event or challenge with friends, colleagues, or your school to support our mission.',
    link: { to: '/contact', label: 'Plan with us' },
  },
]

const STEPS = [
  {
    icon: ListChecks,
    title: 'Choose a way to help',
    text: 'Donate, volunteer, partner, share expertise, or spread the word.',
  },
  {
    icon: MessageCircle,
    title: 'Get in touch',
    text: 'Send us a message describing your interest, skills, or organization.',
  },
  {
    icon: Rocket,
    title: 'Start together',
    text: 'We talk through what you would like to do and where it can help most.',
  },
]

const FAQ = [
  {
    q: 'How can I volunteer?',
    a: 'Send us a message through the contact page. Let us know what you are interested in, any relevant skills, and your availability.',
  },
  {
    q: 'Can my business or organization get involved?',
    a: 'Yes. We welcome partnerships with schools, community organizations, and businesses that share our commitment to accessibility and inclusion.',
  },
  {
    q: 'Can I donate online?',
    a: 'Online donations are not available on this website yet. Visit the donate page for the latest information, or contact us if you would like to give in the meantime.',
  },
  {
    q: 'I cannot give time or money right now. How else can I help?',
    a: 'Sharing our work with friends, family, and colleagues helps more people learn about inclusion and about AUS Foundation.',
  },
]

export default function GetInvolvedPage() {
  const scope = usePage('/get-involved')

  return (
    <div ref={scope}>
      <PageHero
        label="Get Involved"
        eyebrow="Every contribution matters"
        title="Help Create More Possibilities."
        intro="Whether you choose to donate, volunteer, share your expertise, or partner with AUS Foundation, you can help support a future where more children have access to meaningful opportunities."
        photo={{ name: 'involve-cleanup', alt: 'Smiling volunteers in matching shirts work together outdoors on a sunny day.' }}
      >
        <ButtonLink to="/donate" variant="accent">
          Donate Now
        </ButtonLink>
        <ButtonLink to="/contact" variant="outline-light" arrow={false}>
          Contact Us
        </ButtonLink>
      </PageHero>

      <section className="section section--sky" aria-labelledby="ways-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="ways-title" className="section-title">
              Ways to Help.
            </h2>
          </div>

          <div className="ways" data-reveal-stagger>
            <article className="way-feature on-dark">
              <span className="info-card__icon way-feature__icon" aria-hidden="true">
                <Heart size={24} strokeWidth={2} />
              </span>
              <h3 className="way-feature__title">Donate</h3>
              <p>
                Donations help advance our mission and initiatives for children, youth, and families, from learning and
                recreation to family support.
              </p>
              <ButtonLink to="/donate" variant="accent">
                Donate Now
              </ButtonLink>
            </article>

            {WAYS.map(({ icon: Icon, title, text, link }) => (
              <article key={title} className="info-card">
                <span className="info-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </span>
                <h3 className="info-card__title">{title}</h3>
                <p className="info-card__text">{text}</p>
                <CardLink to={link.to} className="way-link">
                  {link.label}
                </CardLink>
              </article>
            ))}

            <article className="info-card way-share">
              <span className="info-card__icon" aria-hidden="true">
                <Gift size={22} strokeWidth={2} />
              </span>
              <h3 className="info-card__title">Spread the Word</h3>
              <p className="info-card__text">
                Telling friends, family, and colleagues about inclusion helps more children feel welcome.
              </p>
              <ShareButton />
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="start-title" className="section-title">
              Getting Started Is Simple.
            </h2>
          </div>
          <ol role="list" className="steps" data-reveal-stagger>
            {STEPS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="step">
                <span className="step__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </span>
                <h3 className="step__title">{title}</h3>
                <p className="step__text">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection id="involved-faq-title" title="Questions About Getting Involved." items={FAQ} tone="ivory" />

      <CtaBand
        title="Ready to Make a Difference?"
        text="Every connection helps more children find a place where they belong. Reach out and let us know how you would like to help."
        secondary={{ to: '/contact', label: 'Contact AUS Foundation' }}
      />
    </div>
  )
}
