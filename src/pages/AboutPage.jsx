import { Ear, HandHeart, House, Sparkles, Route, Users, Accessibility, Check } from 'lucide-react'

import CtaBand from '../components/page/CtaBand.jsx'
import PageHero from '../components/page/PageHero.jsx'
import ButtonLink from '../components/ui/ButtonLink.jsx'
import Photo from '../components/ui/Photo.jsx'
import usePage from '../lib/usePage.js'
import './pages.css'

const BELIEFS = [
  {
    icon: Sparkles,
    title: 'Every child has strengths',
    text: 'Every child has unique strengths, interests, and potential, and deserves the chance to develop them.',
  },
  {
    icon: Accessibility,
    title: 'Inclusion is more than access',
    text: 'It means children are welcomed, respected, heard, and given meaningful opportunities to take part.',
  },
  {
    icon: House,
    title: 'Families are partners',
    text: 'Parents and caregivers know their children best. Their experience shapes what support should look like.',
  },
  {
    icon: Users,
    title: 'Communities share the work',
    text: 'Schools, organizations, volunteers, and neighbours all help decide whether a child feels they belong.',
  },
]

const APPROACH = [
  {
    icon: Ear,
    title: 'Listen',
    text: 'Progress begins with listening to children and families and understanding what they need.',
  },
  {
    icon: Route,
    title: 'Remove barriers',
    text: 'We look for the obstacles, physical, social, or practical, that keep children from taking part.',
  },
  {
    icon: HandHeart,
    title: 'Work together',
    text: 'We connect with people and organizations who share a commitment to accessibility and participation.',
  },
]

const WHO = [
  'Children and youth with disabilities',
  'Parents, families, and caregivers',
  'Educators and community organizations',
  'Communities across Canada',
]

export default function AboutPage() {
  const scope = usePage('/about')

  return (
    <div ref={scope}>
      <PageHero
        label="About Us"
        eyebrow="Who we are"
        title="Building a Canada Where Every Child Belongs."
        intro="AUS Foundation is committed to helping children and youth with disabilities experience greater inclusion, independence, and quality of life."
        photo={{ name: 'about-drawing', alt: 'A woman and a young girl draw side by side at a bright classroom table.' }}
      />

      <section className="section" aria-labelledby="mission-title">
        <div className="container split">
          <div data-reveal>
            <p className="eyebrow">Our mission</p>
            <h2 id="mission-title" className="split__statement">
              To help create communities where children and youth with disabilities can <em>participate, grow, and thrive</em>.
            </h2>
          </div>
          <div className="prose" data-reveal="0.1">
            <p className="lead">
              We believe that every child has unique strengths, interests, and potential. With appropriate support,
              accessible opportunities, and a welcoming community, children can participate more fully in the activities
              and experiences that matter to them.
            </p>
            <p>
              Through programs, educational resources, recreational opportunities, and family-focused community support,
              AUS Foundation aims to help create environments where children are respected, encouraged, and included.
            </p>
            <p>
              Our work is guided by six areas of focus: learning and education, inclusion and accessibility, recreation and
              social connection, independence and life skills, family and caregiver support, and community partnerships.
            </p>
            <ButtonLink to="/programs" variant="secondary">
              Explore Our Areas of Focus
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section--ivory" aria-labelledby="beliefs-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="beliefs-title" className="section-title">
              What We Believe.
            </h2>
          </div>
          <ul role="list" className="card-grid" data-reveal-stagger>
            {BELIEFS.map(({ icon: Icon, title, text }) => (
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

      <section className="section section--navy on-dark" aria-labelledby="approach-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow eyebrow--on-dark">Our approach</p>
            <h2 id="approach-title" className="section-title">
              How We Work.
            </h2>
          </div>
          <ol role="list" className="steps" data-reveal-stagger>
            {APPROACH.map(({ icon: Icon, title, text }) => (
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

      <section className="section" aria-labelledby="who-title">
        <div className="container media-split">
          <div className="media-split__photo" data-reveal-media>
            <Photo
              name="why-family"
              sizes="(min-width: 960px) 45vw, 92vw"
              alt="A family walks hand in hand through a sunny meadow, children leading the way."
            />
          </div>
          <div data-reveal>
            <h2 id="who-title" className="section-title">
              Who We Serve.
            </h2>
            <p className="lead media-split__lead">
              Our focus is children and youth with disabilities, and the families and communities around them.
            </p>
            <ul role="list" className="checklist">
              {WHO.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={20} strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
