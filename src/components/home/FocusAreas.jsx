import { Accessibility, BookOpen, Footprints, House, Network, Smile } from 'lucide-react'

import ButtonLink from '../ui/ButtonLink.jsx'
import Photo from '../ui/Photo.jsx'
import './focus-areas.css'

// Areas of focus describe where the foundation directs its work. They are not
// claims that each is currently running as a dedicated program.
const AREAS = [
  {
    key: 'learning',
    icon: BookOpen,
    photo: { name: 'focus-learning', alt: 'Children draw and write together at their tables in a bright primary school classroom.' },
    title: 'Learning and Education',
    text: "Encouraging access to educational resources and learning opportunities that support each child's development and individual strengths, so every child can learn in ways that work for them.",
  },
  {
    key: 'inclusion',
    icon: Accessibility,
    title: 'Inclusion and Accessibility',
    text: 'Promoting welcoming community spaces and experiences where children with disabilities can participate alongside their peers, with barriers removed rather than worked around.',
  },
  {
    key: 'recreation',
    icon: Smile,
    title: 'Recreation and Social Connection',
    text: 'Supporting opportunities for play, recreation, friendship, creativity, and shared experiences that help children feel part of the group.',
  },
  {
    key: 'independence',
    icon: Footprints,
    title: 'Independence and Life Skills',
    text: 'Encouraging confidence, self-expression, decision-making, and the everyday skills that help young people shape their own futures.',
  },
  {
    key: 'family',
    icon: House,
    title: 'Family and Caregiver Support',
    text: 'Helping families and caregivers connect with useful resources, information, and community support, so no family has to find its way alone.',
  },
  {
    key: 'partners',
    icon: Network,
    photo: { name: 'focus-partners', alt: 'A small group talks together around a table in a bright shared workspace.' },
    title: 'Community Partnerships',
    text: 'Working toward meaningful collaborations with organizations that advance accessibility, awareness, and inclusion across the community.',
  },
]

export default function FocusAreas() {
  return (
    <section className="section focus" aria-labelledby="focus-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">How we support our mission</p>
          <h2 id="focus-title" className="section-title">
            Opportunities That Help Every Child Thrive.
          </h2>
          <p className="section-intro">
            Six areas guide our work. Each one focuses on a different part of a child&rsquo;s life, and together they
            describe the inclusive community we are working toward.
          </p>
        </div>

        <ul role="list" className="focus__grid" data-reveal-stagger>
          {AREAS.map(({ key, icon: Icon, photo, title, text }) => (
            <li key={key} className={`bento-card focus-card focus-card--${key}${photo ? ' bento-card--photo' : ''}`}>
              {photo && (
                <div className="media-fill">
                  <Photo name={photo.name} sizes="(min-width: 1100px) 50vw, (min-width: 641px) 50vw, 94vw" alt={photo.alt} />
                </div>
              )}
              <span className="bento-card__icon focus-card__icon" aria-hidden="true">
                <Icon size={24} strokeWidth={1.9} />
              </span>
              <div className="focus-card__body">
                <h3 className="bento-card__title">{title}</h3>
                <p className="bento-card__text">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="focus__cta" data-reveal>
          <ButtonLink to="/programs">Explore Our Areas of Focus</ButtonLink>
        </div>
      </div>
    </section>
  )
}
