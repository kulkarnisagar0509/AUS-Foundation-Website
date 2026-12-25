import { Check, Handshake, Heart, Megaphone, UsersRound } from 'lucide-react'

import ButtonLink from '../ui/ButtonLink.jsx'
import CardLink from '../ui/CardLink.jsx'
import Photo from '../ui/Photo.jsx'
import ShareButton from './ShareButton.jsx'
import './get-involved.css'

// Drawn from the published areas of focus; not a list of funded programs.
const SUPPORT_AREAS = ['Learning and educational opportunities', 'Inclusive recreation and friendship', 'Family and caregiver support']

export default function GetInvolved() {
  return (
    <section id="support" tabIndex={-1} className="section involve" aria-labelledby="involve-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="involve-title" className="section-title">
            Help Create More Possibilities.
          </h2>
          <p className="section-intro">
            Every contribution toward inclusion matters. Whether you choose to donate, volunteer, share your expertise,
            or partner with AUS Foundation, you can help support a future where more children have access to meaningful
            opportunities.
          </p>
        </div>

        <ul role="list" className="involve__grid" data-reveal-stagger>
          <li className="bento-card involve__support on-dark">
            <span className="bento-card__icon involve__icon--light" aria-hidden="true">
              <Heart size={26} strokeWidth={1.9} />
            </span>
            <div className="involve__support-body">
              <h3 className="bento-card__title involve__support-title">Support the Mission</h3>
              <p>
                Donations help advance our mission and initiatives for children, youth, and families, and help more
                children find a place where they belong.
              </p>
            </div>
            <ul role="list" className="involve__areas" aria-label="Your support helps advance">
              {SUPPORT_AREAS.map((area) => (
                <li key={area}>
                  <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                  {area}
                </li>
              ))}
            </ul>
            <div className="involve__support-actions">
              <ButtonLink to="/donate" variant="accent">
                Donate Now
              </ButtonLink>
              <CardLink to="/get-involved" className="involve__light-link">
                Get Involved With AUS Foundation
              </CardLink>
            </div>
          </li>

          <li className="bento-card bento-card--photo involve__volunteer">
            <div className="media-fill">
              <Photo
                name="involve-cleanup"
                sizes="(min-width: 1100px) 60vw, 94vw"
                alt="Smiling volunteers in matching shirts work together outdoors on a sunny day."
              />
            </div>
            <span className="bento-card__icon involve__icon--light" aria-hidden="true">
              <UsersRound size={24} strokeWidth={1.9} />
            </span>
            <h3 className="bento-card__title">Volunteer</h3>
            <p className="bento-card__text involve__volunteer-text">
              Contribute your time and skills to our cause, from helping at activities to sharing professional expertise.
            </p>
            <CardLink to="/get-involved" className="involve__light-link">
              Volunteer with us
            </CardLink>
          </li>

          <li className="bento-card involve__partner">
            <span className="bento-card__icon involve__icon--teal" aria-hidden="true">
              <Handshake size={24} strokeWidth={1.9} />
            </span>
            <h3 className="bento-card__title">Partner</h3>
            <p className="bento-card__text">
              Join us in working toward inclusive communities as a school, organization, or local business.
            </p>
            <CardLink to="/contact">Start a conversation</CardLink>
          </li>

          <li className="bento-card involve__share">
            <span className="bento-card__icon involve__icon--orange" aria-hidden="true">
              <Megaphone size={24} strokeWidth={1.9} />
            </span>
            <h3 className="bento-card__title">Spread the Word</h3>
            <p className="bento-card__text">
              Telling friends, family, and colleagues about inclusion helps more children feel welcome.
            </p>
            <ShareButton />
          </li>
        </ul>
      </div>
    </section>
  )
}
