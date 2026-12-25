import { Plus } from 'lucide-react'

import './faq.css'

/**
 * Frequently asked questions as native <details> disclosures: keyboard and
 * screen-reader support come from the browser, and answers are in the HTML
 * (prerendered and searchable) whether or not they are open.
 */
export default function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(({ q, a }) => (
        <details key={q} className="faq__item">
          <summary className="faq__question">
            <span>{q}</span>
            <Plus className="faq__icon" aria-hidden="true" size={20} strokeWidth={2.25} />
          </summary>
          <div className="faq__answer">{typeof a === 'string' ? <p>{a}</p> : a}</div>
        </details>
      ))}
    </div>
  )
}
