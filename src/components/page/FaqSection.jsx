import Faq from './Faq.jsx'

/** A titled FAQ section used across inner pages. */
export default function FaqSection({ id, title, intro, items, tone }) {
  return (
    <section className={`section${tone ? ` section--${tone}` : ''}`} aria-labelledby={id}>
      <div className="container faq-section">
        <div className="faq-section__head" data-reveal>
          <h2 id={id} className="section-title">
            {title}
          </h2>
          {intro && <p className="section-intro">{intro}</p>}
        </div>
        <div data-reveal="0.1">
          <Faq items={items} />
        </div>
      </div>
    </section>
  )
}
