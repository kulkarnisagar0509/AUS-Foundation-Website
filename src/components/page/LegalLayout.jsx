import PageHero from './PageHero.jsx'
import './legal.css'

/**
 * Document layout for policy pages: a page header, a sticky table of contents
 * on wide screens, and readable long-form sections.
 */
export default function LegalLayout({ label, title, intro, updated, sections }) {
  return (
    <>
      <PageHero label={label} title={title} intro={intro} />
      <section className="section legal" aria-label={`${title} content`}>
        <div className="container legal__grid">
          <nav className="legal__toc" aria-labelledby="legal-toc-title">
            <h2 id="legal-toc-title" className="legal__toc-title">
              On this page
            </h2>
            <ol role="list">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="legal__body">
            {updated && <p className="legal__updated">Last updated: {updated}</p>}
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="legal__section" aria-labelledby={`${s.id}-title`}>
                <h2 id={`${s.id}-title`} className="legal__heading">
                  {s.heading}
                </h2>
                <div className="legal__prose">{s.body}</div>
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  )
}
