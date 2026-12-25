import { BookOpen, HandHeart, Sprout, UsersRound } from 'lucide-react'

import ButtonLink from '../ui/ButtonLink.jsx'
import Photo from '../ui/Photo.jsx'
import './about.css'

const COMMITMENTS = [
  { icon: UsersRound, title: 'Inclusion', text: 'Welcoming spaces where every child takes part.' },
  { icon: Sprout, title: 'Independence', text: 'Confidence and everyday skills that grow over time.' },
  { icon: BookOpen, title: 'Learning', text: 'Access to educational resources and opportunities.' },
  { icon: HandHeart, title: 'Family support', text: 'Connections to information and community.' },
]

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__mosaic">
          <div className="about__photo about__photo--main" data-reveal-media>
            <Photo
              name="about-drawing"
              sizes="(min-width: 1280px) 600px, (min-width: 960px) 46vw, 94vw"
              alt="A woman and a young girl draw side by side at a bright classroom table."
            />
          </div>
          <div className="about__photo about__photo--small" data-reveal-media>
            <Photo
              name="community-parachute"
              sizes="(min-width: 960px) 22vw, 46vw"
              alt="Children and adults lift a bright play parachute together in a sunny field."
            />
          </div>
          <div className="about__statement on-dark" data-reveal>
            <p>Every child has unique strengths, interests, and potential.</p>
          </div>
        </div>

        <div className="about__content" data-reveal>
          <p className="eyebrow">Who we are</p>
          <h2 id="about-title" className="section-title">
            Every Ability Deserves an Opportunity.
          </h2>
          <div className="prose about__prose">
            <p className="lead">
              AUS Foundation is committed to helping children and youth with disabilities experience greater inclusion,
              independence, and quality of life.
            </p>
            <p>
              We believe that with appropriate support, accessible opportunities, and a welcoming community, children can
              participate more fully in the activities and experiences that matter to them: in the classroom, on the
              playground, and in community life.
            </p>
            <p>
              Through programs, educational resources, recreational opportunities, and family-focused community support,
              we aim to help create environments where children are respected, encouraged, and included, and where
              families feel connected rather than alone.
            </p>
          </div>

          <ul role="list" className="about__commitments">
            {COMMITMENTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="commitment">
                <Icon className="commitment__icon" aria-hidden="true" size={22} strokeWidth={2} />
                <div>
                  <h3 className="commitment__title">{title}</h3>
                  <p className="commitment__text">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <ButtonLink to="/about">Learn About AUS Foundation</ButtonLink>
        </div>
      </div>
    </section>
  )
}
