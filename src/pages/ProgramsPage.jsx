import { Accessibility, BookOpen, Check, Footprints, HandHeart, House, Info, Network, Smile, Users } from 'lucide-react'

import CtaBand from '../components/page/CtaBand.jsx'
import FaqSection from '../components/page/FaqSection.jsx'
import PageHero from '../components/page/PageHero.jsx'
import ServicesGrid from '../components/page/ServicesGrid.jsx'
import usePage from '../lib/usePage.js'
import './pages.css'

// Areas of focus with the outcomes each one works toward. These are aims,
// not descriptions of programs that are currently running.
const AREAS = [
  {
    icon: BookOpen,
    tone: 'blue',
    title: 'Learning and Education',
    text: "Encouraging access to educational resources and learning opportunities that support each child's development and individual strengths.",
    aims: [
      'Learning resources suited to different needs and abilities',
      'Encouragement that builds on each child’s strengths',
      'Stronger links between families and learning opportunities',
    ],
  },
  {
    icon: Accessibility,
    tone: 'teal',
    title: 'Inclusion and Accessibility',
    text: 'Promoting welcoming community spaces and experiences where children with disabilities can participate alongside their peers.',
    aims: [
      'Spaces and activities designed so every child can join in',
      'Awareness of physical, social, and information barriers',
      'Children taking part alongside their peers, not apart from them',
    ],
  },
  {
    icon: Smile,
    tone: 'orange',
    title: 'Recreation and Social Connection',
    text: 'Supporting opportunities for play, recreation, friendship, creativity, and shared experiences.',
    aims: [
      'Inclusive play, sport, arts, and recreation',
      'Opportunities to make and keep friends',
      'Shared experiences that build a sense of belonging',
    ],
  },
  {
    icon: Footprints,
    tone: 'green',
    title: 'Independence and Life Skills',
    text: 'Encouraging confidence, self-expression, decision-making, and the development of everyday skills.',
    aims: [
      'Confidence and self-expression',
      'Everyday skills that grow independence over time',
      'Young people having a say in decisions about their lives',
    ],
  },
  {
    icon: House,
    tone: 'blue',
    title: 'Family and Caregiver Support',
    text: 'Helping families connect with useful resources, information, and community support.',
    aims: [
      'Clear, practical information for parents and caregivers',
      'Connections to community resources',
      'Families feeling supported rather than alone',
    ],
  },
  {
    icon: Network,
    tone: 'teal',
    title: 'Community Partnerships',
    text: 'Working toward meaningful collaborations that advance accessibility, awareness, and inclusion.',
    aims: [
      'Collaboration with schools and community organizations',
      'Shared efforts to raise awareness of inclusion',
      'Partnerships that widen access to opportunities',
    ],
  },
]

const PRINCIPLES = [
  {
    icon: Users,
    title: 'Shaped with families',
    text: 'What children and families tell us about their needs comes first.',
  },
  {
    icon: Accessibility,
    title: 'Accessible by design',
    text: 'Accessibility is planned from the start, not added at the end.',
  },
  {
    icon: HandHeart,
    title: 'Built with partners',
    text: 'Working with others helps opportunities reach more children.',
  },
]

const FAQ = [
  {
    q: 'Which services are available now?',
    a: 'AUS Foundation provides free food, clothes, blankets and socks, transportation, a psychotherapist for mental health support, and a dietary aide for people in need. Contact us to ask how to access any of them.',
  },
  {
    q: 'Are the areas of focus running programs?',
    a: 'The six areas of focus describe where AUS Foundation directs its longer-term work. When specific programs are ready, we will describe them on this page, including who they are for and how to take part.',
  },
  {
    q: 'Who will programs be for?',
    a: 'Our focus is children and youth with disabilities, along with their families and caregivers. Eligibility will be listed with each program as it is announced.',
  },
  {
    q: 'Can my school or organization work with you?',
    a: 'Yes. Community partnerships are one of our areas of focus. Please contact us to start a conversation about working together.',
  },
  {
    q: 'How can I stay informed?',
    a: 'Check this page for updates, or contact us and let us know what you are interested in.',
  },
]

export default function ProgramsPage() {
  const scope = usePage('/programs')

  return (
    <div ref={scope}>
      <PageHero
        label="Our Programs"
        eyebrow="How we support our mission"
        title="Opportunities That Help Every Child Thrive."
        intro="Six areas of focus guide our work. Each one addresses a different part of a child’s life, and together they describe the inclusive community we are working toward."
        photo={{ name: 'focus-learning', alt: 'Children draw and write together at their tables in a bright primary school classroom.' }}
      />

      <section id="services" className="section services" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">What we provide</p>
            <h2 id="services-title" className="section-title">
              Our Services.
            </h2>
            <p className="section-intro">
              Alongside our areas of focus, AUS Foundation provides practical, everyday support for people in need.
              Contact us to find out how to access any of these services.
            </p>
          </div>
          <ServicesGrid />
        </div>
      </section>

      <section className="section" aria-labelledby="areas-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="areas-title" className="section-title">
              Our Areas of Focus.
            </h2>
            <div className="notice">
              <Info aria-hidden="true" size={22} />
              <div>
                <p className="notice__title">Areas of focus, not a program list</p>
                <p>
                  These areas guide our work. Details of specific programs will be published here as they become
                  available.
                </p>
              </div>
            </div>
          </div>

          <ul role="list" className="area-grid" data-reveal-stagger>
            {AREAS.map(({ icon: Icon, tone, title, text, aims }) => (
              <li key={title} className={`area-card area-card--${tone}`}>
                <span className="area-card__icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={1.9} />
                </span>
                <h3 className="area-card__title">{title}</h3>
                <p className="area-card__text">{text}</p>
                <p className="area-card__label">What we work toward</p>
                <ul role="list" className="area-card__aims">
                  {aims.map((aim) => (
                    <li key={aim}>
                      <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                      {aim}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--navy on-dark" aria-labelledby="principles-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="principles-title" className="section-title">
              How Programs Will Be Shaped.
            </h2>
          </div>
          <ul role="list" className="card-grid" data-reveal-stagger>
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="info-card">
                <span className="info-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </span>
                <h3 className="info-card__title">{title}</h3>
                <p className="info-card__text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection id="programs-faq-title" title="Questions About Our Programs." items={FAQ} />

      <CtaBand />
    </div>
  )
}
