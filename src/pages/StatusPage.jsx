import ButtonLink from '../components/ui/ButtonLink.jsx'
import { BrandMark } from '../components/ui/BrandLogo.jsx'
import './status-page.css'

/** Shared branded layout for the Under Construction and Not Found screens. */
export default function StatusPage({ eyebrow, title, action, children }) {
  return (
    <section className="status-page" aria-labelledby="status-title">
      <div className="container status-page__inner">
        <BrandMark className="status-page__mark" />
        {eyebrow && <p className="eyebrow status-page__eyebrow">{eyebrow}</p>}
        <h1 id="status-title" className="status-page__title">
          {title}
        </h1>
        <div className="status-page__text">{children}</div>
        <div className="btn-row status-page__actions">
          <ButtonLink to="/">Back to Homepage</ButtonLink>
          {action && (
            <ButtonLink to={action.to} variant="secondary">
              {action.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  )
}
