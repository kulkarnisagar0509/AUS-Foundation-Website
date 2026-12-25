import { Building2, GraduationCap, HandHelping, House, Store } from 'lucide-react'

import ButtonLink from '../ui/ButtonLink.jsx'
import Photo from '../ui/Photo.jsx'
import './together.css'

// Each photo illustrates a role in building inclusive communities. They are
// stock photographs, not AUS Foundation participants (see CREDITS.md).
const PHOTO_ROLES = [
  {
    key: 'family',
    icon: House,
    title: 'Families',
    text: 'Share what children need and what helps them thrive.',
    photo: 'together-family',
    alt: 'Two parents and their two young sons play a board game together around the living room table.',
  },
  {
    key: 'educator',
    icon: GraduationCap,
    title: 'Educators',
    text: 'Shape classrooms where every learner takes part.',
    photo: 'together-educator',
    alt: 'A teacher counts on her fingers with a young boy during a lesson in a bright classroom.',
  },
  {
    key: 'volunteers',
    icon: HandHelping,
    title: 'Volunteers',
    text: 'Bring time, skills, and encouragement.',
    photo: 'together-volunteers',
    alt: 'Smiling young volunteers in matching shirts sort donations together.',
  },
]

const MORE_ROLES = [
  { icon: Building2, title: 'Organizations', text: 'Open programs and spaces to more children.' },
  { icon: Store, title: 'Local partners', text: 'Make everyday community life more accessible.' },
]

export default function Together() {
  return (
    <section className="section together" aria-labelledby="together-title">
      <div className="container">
        <div className="together__head" data-reveal>
          <h2 id="together-title" className="section-title">
            Inclusion Is Something We Build Together.
          </h2>
          <div className="prose together__prose">
            <p className="lead">
              Families, educators, community organizations, volunteers, and local partners all have a role in creating a
              more inclusive future.
            </p>
            <p>
              AUS Foundation welcomes opportunities to connect with people and organizations that share our commitment to
              accessibility, participation, and the well-being of children and youth with disabilities. Together, we can
              help create environments where every child feels valued and has the opportunity to thrive.
            </p>
          </div>
        </div>

        <ul role="list" className="together__roles" data-reveal-stagger>
          {PHOTO_ROLES.map(({ key, icon: Icon, title, text, photo, alt }) => (
            <li key={key} className={`role-card role-card--${key}`}>
              <div className="role-card__photo">
                <Photo name={photo} sizes="(min-width: 960px) 30vw, (min-width: 641px) 46vw, 92vw" alt={alt} />
              </div>
              <div className="role-card__body">
                <span className="role-card__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div>
                  <h3 className="role-card__title">{title}</h3>
                  <p className="role-card__text">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="together__more" data-reveal>
          <ul role="list" className="together__more-list">
            {MORE_ROLES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="more-role">
                <span className="role-card__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div>
                  <h3 className="role-card__title">{title}</h3>
                  <p className="role-card__text">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <ButtonLink to="/contact">Connect With Us</ButtonLink>
        </div>
      </div>
    </section>
  )
}
