import ButtonLink from '../ui/ButtonLink.jsx'
import './cta-band.css'

/** Closing call to action used at the end of inner pages. */
export default function CtaBand({
  title = 'Help Create More Possibilities.',
  text = 'Whether you donate, volunteer, share your expertise, or partner with us, you can help more children find a place where they belong.',
  secondary = { to: '/get-involved', label: 'Ways to Get Involved' },
}) {
  return (
    <section className="cta-band on-dark" aria-labelledby="cta-band-title">
      <div className="container">
        <div className="cta-band__panel" data-reveal>
          <span className="cta-band__ring" aria-hidden="true" />
          <div className="cta-band__copy">
            <h2 id="cta-band-title" className="cta-band__title">
              {title}
            </h2>
            <p className="cta-band__text">{text}</p>
          </div>
          <div className="btn-row cta-band__actions">
            <ButtonLink to="/donate" variant="accent">
              Donate Now
            </ButtonLink>
            {secondary && (
              <ButtonLink to={secondary.to} variant="light">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
