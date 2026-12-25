import { Accessibility, Compass, HeartHandshake, Home, UsersRound } from 'lucide-react'

import Photo from '../ui/Photo.jsx'
import './why-inclusion.css'

const PRINCIPLES = [
  {
    icon: HeartHandshake,
    title: 'Belonging',
    text: 'Feeling welcomed and valued is the foundation for confidence, friendship, and learning.',
  },
  {
    icon: Compass,
    title: 'Opportunity',
    text: 'Children grow when they can try new things, discover interests, and build on their strengths.',
  },
  {
    icon: UsersRound,
    title: 'Participation',
    text: 'Taking part alongside peers, rather than watching from the side, is what makes an experience shared.',
  },
  {
    icon: Accessibility,
    title: 'Accessibility',
    text: 'Removing physical, social, and information barriers lets more children join in from the start.',
  },
  {
    icon: Home,
    title: 'Community support',
    text: 'Families thrive when neighbours, schools, and organizations share the work of including every child.',
  },
]

export default function WhyInclusion() {
  return (
    <section className="section why on-dark" aria-labelledby="why-title">
      <div className="container why__grid">
        <div className="why__intro" data-reveal>
          <p className="eyebrow eyebrow--on-dark">Why inclusion matters</p>
          <h2 id="why-title" className="section-title why__title">
            When Children Belong, Communities Grow Stronger.
          </h2>
          <p className="why__text">
            Inclusion is not a single program or a ramp at the door. It is the everyday experience of being expected,
            welcomed, and counted in. When that experience is missing, children miss out on far more than an activity:
            they miss the friendships, confidence, and sense of place that come with it.
          </p>
          <p className="why__statement">
            Every child should be able to look around a classroom, a playground, or a community event and know:{' '}
            <span>I belong here.</span>
          </p>
        </div>

        <ul role="list" className="why__principles" data-reveal-stagger>
          {PRINCIPLES.slice(0, 2).map((p) => (
            <Principle key={p.title} {...p} />
          ))}
          <li className="why__photo">
            <Photo
              name="why-family"
              sizes="(min-width: 1100px) 20vw, (min-width: 641px) 45vw, 94vw"
              alt="A family walks hand in hand through a sunny meadow, children leading the way."
            />
          </li>
          {PRINCIPLES.slice(2).map((p) => (
            <Principle key={p.title} {...p} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function Principle({ icon: Icon, title, text }) {
  return (
    <li className="principle">
      <Icon className="principle__icon" aria-hidden="true" size={24} strokeWidth={1.9} />
      <h3 className="principle__title">{title}</h3>
      <p className="principle__text">{text}</p>
    </li>
  )
}
