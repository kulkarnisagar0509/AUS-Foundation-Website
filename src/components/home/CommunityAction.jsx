import { Handshake, HeartHandshake, Lightbulb, UsersRound } from 'lucide-react'

import CardLink from '../ui/CardLink.jsx'
import Photo from '../ui/Photo.jsx'
import './community-action.css'

// General ways to support the mission. These describe kinds of help, not
// specific AUS Foundation programs or events.
export default function CommunityAction() {
  return (
    <section className="section action" aria-labelledby="action-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="action-title" className="section-title">
            Together, We Can Make Inclusion Possible.
          </h2>
          <p className="section-intro">
            Lasting change begins when people come together around a shared purpose. Your support can help create
            opportunities for children and youth with disabilities and strengthen the communities around them.
          </p>
        </div>

        <ul role="list" className="action__grid" data-reveal-stagger>
          <li className="bento-card bento-card--photo action__support">
            <div className="media-fill">
              <Photo
                name="action-tent"
                sizes="(min-width: 1100px) 50vw, 94vw"
                alt="Volunteers in matching shirts organize supplies together beneath a blue canopy."
              />
            </div>
            <span className="bento-card__icon action__icon--accent" aria-hidden="true">
              <HeartHandshake size={26} strokeWidth={1.9} />
            </span>
            <h3 className="bento-card__title action__support-title">Support Our Mission</h3>
            <p className="bento-card__text action__support-text">
              Your support helps advance opportunities that encourage learning, participation, and independence for
              children and youth with disabilities.
            </p>
            <CardLink to="/#support">Ways to support</CardLink>
          </li>

          <li className="bento-card action__volunteer on-dark">
            <div className="action__volunteer-body">
              <span className="bento-card__icon action__icon--glass" aria-hidden="true">
                <UsersRound size={26} strokeWidth={1.9} />
              </span>
              <h3 className="bento-card__title">Volunteer Your Time</h3>
              <p className="bento-card__text">
                Share your time, skills, and ideas. Every helping hand makes welcoming experiences possible.
              </p>
              <CardLink to="/get-involved">Volunteer with us</CardLink>
            </div>
            <div className="action__volunteer-media">
              <Photo
                name="action-sorting"
                sizes="(min-width: 1100px) 20vw, 94vw"
                alt="Volunteers' gloved hands sort donated food at a long table."
              />
            </div>
          </li>

          <li className="bento-card action__partner">
            <div className="action__partner-media">
              <Photo
                name="action-circle"
                sizes="(min-width: 960px) 25vw, 94vw"
                alt="A group of people sits in a wide circle of chairs on a lawn, talking together."
              />
            </div>
            <span className="bento-card__icon action__icon--blue" aria-hidden="true">
              <Handshake size={24} strokeWidth={1.9} />
            </span>
            <h3 className="bento-card__title">Build Community Partnerships</h3>
            <p className="bento-card__text">
              Collaborate with us to build more accessible and inclusive communities.
            </p>
            <CardLink to="/get-involved">Partner with us</CardLink>
          </li>

          <li className="bento-card action__opportunity">
            <span className="bento-card__icon action__icon--orange" aria-hidden="true">
              <Lightbulb size={24} strokeWidth={1.9} />
            </span>
            <h3 className="bento-card__title">Help Create Opportunities</h3>
            <p className="bento-card__text">
              Bring ideas, expertise, and connections that open doors to learning, recreation, and friendship.
            </p>
            <CardLink to="/programs">See our areas of focus</CardLink>
          </li>
        </ul>
      </div>
    </section>
  )
}
