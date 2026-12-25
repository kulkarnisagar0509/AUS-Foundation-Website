import { Compass, Ear, Eye, HeartHandshake, Info, Sprout, UsersRound } from 'lucide-react'

import CtaBand from '../components/page/CtaBand.jsx'
import PageHero from '../components/page/PageHero.jsx'
import ButtonLink from '../components/ui/ButtonLink.jsx'
import Photo from '../components/ui/Photo.jsx'
import usePage from '../lib/usePage.js'
import './pages.css'

const DIFFERENCE = [
  {
    icon: HeartHandshake,
    tone: 'blue',
    title: 'Feeling welcomed',
    text: 'Being greeted, expected, and included from the very first moment, rather than waiting to be accommodated.',
  },
  {
    icon: UsersRound,
    tone: 'teal',
    title: 'Taking part',
    text: 'Joining in the game, the lesson, or the outing alongside friends, with barriers removed rather than worked around.',
  },
  {
    icon: Sprout,
    tone: 'green',
    title: 'Building confidence',
    text: 'Trying something new, being encouraged, and discovering what is possible, one experience at a time.',
  },
  {
    icon: Compass,
    tone: 'orange',
    title: 'Exploring what is next',
    text: 'Discovering interests, forming friendships, and making choices about the future.',
  },
]

const PRINCIPLES = [
  {
    icon: Eye,
    title: 'Experiences, not only numbers',
    text: 'The most important measure is whether children feel welcomed, take part, and grow in confidence.',
  },
  {
    icon: Ear,
    title: 'Guided by families',
    text: 'Children and families are best placed to tell us whether something is working, and what should change.',
  },
  {
    icon: Info,
    title: 'Open about progress',
    text: 'Supporters deserve to know what their help makes possible, including what we are still learning.',
  },
]

export default function ImpactPage() {
  const scope = usePage('/impact')

  return (
    <div ref={scope}>
      <PageHero
        label="Our Impact"
        eyebrow="Why it matters"
        title="Belonging Can Change a Child’s World."
        intro="Inclusion means more than providing access. It means making sure children are welcomed, respected, heard, and given meaningful opportunities to participate."
        photo={{ name: 'belonging-play', alt: 'Children leap and play with a ball together in a misty, tree-lined park.' }}
      />

      <section className="section" aria-labelledby="difference-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="difference-title" className="section-title">
              The Difference Belonging Makes.
            </h2>
            <p className="section-intro">
              When communities remove barriers and recognize different abilities, children can build confidence,
              discover their interests, form friendships, and develop a stronger sense of belonging.
            </p>
          </div>
          <ul role="list" className="area-grid area-grid--four" data-reveal-stagger>
            {DIFFERENCE.map(({ icon: Icon, tone, title, text }) => (
              <li key={title} className={`area-card area-card--${tone}`}>
                <span className="area-card__icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.9} />
                </span>
                <h3 className="area-card__title">{title}</h3>
                <p className="area-card__text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--navy on-dark" aria-labelledby="measure-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow eyebrow--on-dark">How we think about impact</p>
            <h2 id="measure-title" className="section-title">
              Progress Starts With Listening.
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

      <section className="section section--ivory" aria-labelledby="updates-title">
        <div className="container media-split">
          <div className="media-split__photo" data-reveal-media>
            <Photo
              name="community-parachute"
              sizes="(min-width: 960px) 45vw, 92vw"
              alt="Children and adults lift a bright play parachute together in a sunny field."
            />
          </div>
          <div className="prose" data-reveal>
            <h2 id="updates-title" className="section-title">
              Updates on Our Work.
            </h2>
            <p className="lead">
              As AUS Foundation’s work grows, this page will share updates on programs, partnerships, and how support
              is put to use.
            </p>
            <p>
              Have a question about our work, or an idea for how we could help in your community? We would love to hear
              from you.
            </p>
            <div className="btn-row">
              <ButtonLink to="/contact">Contact Us</ButtonLink>
              <ButtonLink to="/programs" variant="secondary">
                Our Areas of Focus
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
