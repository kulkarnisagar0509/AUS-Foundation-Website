import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

/** Text link with an arrow that travels on hover (card or link). */
export default function CardLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`card-link ${className}`.trim()}>
      <span>{children}</span>
      <ArrowRight className="card-link__icon" aria-hidden="true" size={18} strokeWidth={2.25} />
    </Link>
  )
}
