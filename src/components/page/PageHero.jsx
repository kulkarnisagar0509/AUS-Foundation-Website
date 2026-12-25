import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

import Photo from '../ui/Photo.jsx'
import './page-hero.css'

/**
 * Navy page header shared by every inner page: breadcrumb, eyebrow, heading,
 * introduction, optional actions and an optional framed photo. The entrance
 * is CSS-only so it runs straight from the prerendered HTML.
 */
export default function PageHero({ label, eyebrow, title, intro, photo, children }) {
  return (
    <section className={`page-hero on-dark${photo ? ' page-hero--photo' : ''}`} aria-labelledby="page-title">
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <ol role="list">
              <li>
                <Link to="/">Home</Link>
                <ChevronRight aria-hidden="true" size={14} />
              </li>
              <li aria-current="page">{label}</li>
            </ol>
          </nav>
          {eyebrow && <p className="eyebrow eyebrow--on-dark">{eyebrow}</p>}
          <h1 id="page-title" className="page-hero__title">
            {title}
          </h1>
          {intro && <p className="page-hero__intro">{intro}</p>}
          {children && <div className="btn-row page-hero__actions">{children}</div>}
        </div>

        {photo && (
          <div className="page-hero__media">
            <span className="page-hero__block" aria-hidden="true" />
            <div className="page-hero__photo">
              <Photo name={photo.name} priority sizes="(min-width: 960px) 42vw, 92vw" alt={photo.alt} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
