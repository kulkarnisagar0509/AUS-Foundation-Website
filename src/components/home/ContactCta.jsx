import ButtonLink from '../ui/ButtonLink.jsx'
import ContactForm from './ContactForm.jsx'
import './contact-cta.css'

export default function ContactCta() {
  return (
    <section className="section final on-dark" aria-labelledby="final-title">
      <div className="final__backdrop" aria-hidden="true">
        <span className="final__rings" />
        <span className="final__blob" />
        <span className="aurora final__aurora" />
      </div>
      <div className="container final__grid">
        <div className="final__intro" data-reveal>
          <h2 id="final-title" className="section-title final__title">
            Let&rsquo;s Create a More Inclusive Future.
          </h2>
          <p className="final__lead">
            Have a question, an idea, or an interest in working together? We would love to hear from you.
          </p>
          <p className="final__text">
            Whether you&rsquo;re a family member, community organization, volunteer, or potential partner, reach out to
            start a conversation. Every connection helps more children find a place where they belong.
          </p>
          <div className="btn-row final__actions">
            <ButtonLink to="/contact" variant="light">
              Contact AUS Foundation
            </ButtonLink>
            <ButtonLink to="/donate" variant="accent">
              Donate Now
            </ButtonLink>
          </div>
        </div>

        <div data-reveal="0.1">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
